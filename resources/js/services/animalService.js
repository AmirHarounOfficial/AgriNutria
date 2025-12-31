import api from './api';

export const getAnimals = async () => {
    const response = await api.get('/animals');
    return response.data;
};

export const getSubtypeDetails = async (id) => {
    const response = await api.get(`/animals/subtypes/${id}`);
    return response.data;
};
