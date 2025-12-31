import api from './api';

export const getIngredients = async () => {
    const response = await api.get('/ingredients');
    return response.data;
};
