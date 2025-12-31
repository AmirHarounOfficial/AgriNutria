import api from './api';

export const calculateFormulation = async (subtypeId, ingredientIds, percentages = null, animalStats = null) => {
    const payload = {
        animal_subtype_id: subtypeId,
        ingredients: ingredientIds
    };
    if (percentages) {
        payload.percentages = percentages;
    }
    if (animalStats) {
        payload.animal_stats = animalStats;
    }
    const response = await api.post('/calculate', payload);
    return response.data;
};

export const saveFormulation = async (data) => {
    const response = await api.post('/formulations', data);
    return response.data;
};

export const downloadFormulationPdf = async (data) => {
    const response = await api.post('/export-pdf', data, {
        responseType: 'blob'
    });
    return response.data;
};

export const getFormulations = async () => {
    const response = await api.get('/formulations');
    return response.data;
};
