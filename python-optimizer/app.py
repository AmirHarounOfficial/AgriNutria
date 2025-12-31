from flask import Flask, request, jsonify
from pulp import *

app = Flask(__name__)

@app.route('/optimize', methods=['POST'])
def optimize_formulation():
    """
    Optimize feed formulation using linear programming with PuLP
    Minimize: cost
    Subject to: nutritional constraints
    """
    try:
        data = request.json
        
        ingredients = data['ingredients']
        requirements = data['requirements']
        
        # Create the LP problem
        prob = LpProblem("Feed_Formulation", LpMinimize)
        
        # Create decision variables (percentage of each ingredient)
        ingredient_vars = {}
        for ing in ingredients:
            ingredient_vars[ing['id']] = LpVariable(f"ing_{ing['id']}", 0, 100)
        
        # Create slack variables for soft constraints (penalty for missing nutrients)
        # Large penalty to ensure slacks are only used when absolutely necessary
        PENALTY = 1000
        slacks = {}
        
        # Objective function components
        costs = [ingredient_vars[ing['id']] * float(ing['price']) / 100 for ing in ingredients]
        
        # Constraint: sum of percentages = 100 (Hard constraint)
        prob += lpSum([ingredient_vars[ing['id']] for ing in ingredients]) == 100, "Total_Percentage"
        
        # Nutritional constraints
        for key, target_val in requirements.items():
            if target_val is None:
                continue
                
            # Detect nutrient name and type (min/max)
            is_max = key.endswith('_max')
            is_min = key.endswith('_min')
            nutrient = key
            if is_max or is_min:
                nutrient = key.rsplit('_', 1)[0]
            
            try:
                target_val = float(target_val)
            except (ValueError, TypeError):
                continue
            
            # Create a slack variable for this requirement
            # For Min constraint: Actual + Slack >= Target  (Slack > 0 means we are below target)
            # For Max constraint: Actual - Slack <= Target  (Slack > 0 means we are above target)
            slack_var = LpVariable(f"slack_{key}", 0)
            slacks[key] = slack_var
            
            # Calculate actual nutrient level in the mix
            actual_level = lpSum([
                ingredient_vars[ing['id']] * float(ing['nutrients'].get(nutrient, 0)) / 100
                for ing in ingredients
            ])
            
            if is_max:
                prob += actual_level - slack_var <= target_val, f"Constraint_{key}"
            else:
                # Default to Min constraint for both 'protein' and 'protein_min'
                prob += actual_level + slack_var >= target_val, f"Constraint_{key}"
        
        # Objective function: minimize total cost + penalties for using slacks
        prob += lpSum(costs) + lpSum([slack_var * PENALTY for slack_var in slacks.values()]), "Total_Objective"
        
        # Solve the problem
        prob.solve(PULP_CBC_CMD(msg=0))
        
        status = LpStatus[prob.status]
        
        # Since we use slacks, 'Optimal' is expected even if requirements aren't met perfectly.
        # If it's still Infeasible, something is fundamentally wrong (e.g. sum percentages != 100)
        if status != 'Optimal':
            return jsonify({
                'success': False,
                'message': f'Optimization failed: {status}'
            }), 400
        
        # Extract solution
        mix = []
        total_cost = 0
        
        # Determine all nutrients present in the mix for reporting
        all_nutrients = set()
        for ing in ingredients:
            all_nutrients.update(ing['nutrients'].keys())
        nutritional_totals = {nutrient: 0 for nutrient in all_nutrients}
        
        for ing in ingredients:
            percentage = ingredient_vars[ing['id']].varValue
            
            if percentage and percentage > 0.001:  # Lower threshold
                cost = percentage * float(ing['price']) / 100
                total_cost += cost
                
                # Calculate nutritional contributions
                for nutrient in all_nutrients:
                    val = ing['nutrients'].get(nutrient, 0)
                    nutritional_totals[nutrient] += percentage * float(val) / 100
                
                mix.append({
                    'ingredient_id': ing['id'],
                    'ingredient': ing['name'],
                    'percentage': round(percentage, 3),
                    'weight_kg': round(percentage * 10, 2),  # per ton
                    'cost': round(cost, 4),
                    'nutrients': ing['nutrients']
                })
        
        # Check slacks to see if any requirements were missed
        unmet_requirements = []
        for key, slack_var in slacks.items():
            val = slack_var.varValue
            if val and val > 0.001:
                unmet_requirements.append({
                    'nutrient': key,
                    'shortfall_or_excess': round(val, 4)
                })
        
        return jsonify({
            'success': True,
            'total_cost_per_kg': round(total_cost, 4),
            'mix': mix,
            'nutritional_analysis': {k: round(v, 4) for k, v in nutritional_totals.items()},
            'optimization_status': status,
            'is_perfect': len(unmet_requirements) == 0,
            'unmet_requirements': unmet_requirements
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': str(e)
        }), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
