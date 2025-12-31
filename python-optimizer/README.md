# Python Linear Programming Optimizer Setup

## Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

## Installation

1. Navigate to the python-optimizer directory:
```bash
cd c:\xampp\htdocs\AgriNutria\python-optimizer
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Service

1. Start the Python optimizer:
```bash
python app.py
```

The service will run on `http://localhost:5000`

2. Test the service:
```bash
curl http://localhost:5000/health
```

## Laravel Configuration

Add to your `.env` file:
```
PYTHON_OPTIMIZER_URL=http://localhost:5000
```

## How It Works

The Python service uses **scipy.optimize.linprog** to solve a linear programming problem:

**Objective**: Minimize total cost

**Constraints**:
- Each nutrient must meet minimum requirements (ME, Protein, Lysine, etc.)
- Sum of all ingredient percentages = 100%
- Each ingredient percentage between 0-100%

**Returns**: Optimal ingredient mix with lowest cost that meets all nutritional requirements.

## Endpoints

- `GET /health` - Health check
- `POST /optimize` - Optimize formulation
  - Body: `{ "ingredients": [...], "requirements": {...} }`
  - Returns: `{ "success": true, "total_cost_per_kg": ..., "mix": [...] }`
