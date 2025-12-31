import api from './api';

// Animals
export const getAdminAnimals = async () => {
    const response = await api.get('/admin/animals');
    return response.data;
};

export const createCategory = async (data) => {
    const response = await api.post('/admin/animals/categories', data);
    return response.data;
};

export const deleteCategory = async (id) => {
    await api.delete(`/admin/animals/categories/${id}`);
};

export const createSubtype = async (data) => {
    const response = await api.post('/admin/animals/subtypes', data);
    return response.data;
};

export const updateSubtypeRequirements = async (id, requirements) => {
    const response = await api.post(`/admin/animals/subtypes/${id}/requirements`, { requirements });
    return response.data;
};

export const deleteSubtype = async (id) => {
    await api.delete(`/admin/animals/subtypes/${id}`);
};

// Ingredients
export const getAdminIngredients = async () => {
    const response = await api.get('/admin/ingredients');
    return response.data;
};

export const createIngredient = async (data) => {
    const response = await api.post('/admin/ingredients', data);
    return response.data;
};

export const updateIngredient = async (id, data) => {
    const response = await api.put(`/admin/ingredients/${id}`, data);
    return response.data;
};

export const deleteIngredient = async (id) => {
    await api.delete(`/admin/ingredients/${id}`);
};
