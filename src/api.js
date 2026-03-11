import axios from 'axios';

const API_URL = 'http://localhost:3001/users';

export const getUsers = async (params) => {
    const { page, limit, search } = params;

    let url = `${API_URL}?_page=${page}&_per_page=${limit}&status=true`;
    if (search) {
        url += `&q=${encodeURIComponent(search)}`;
    }

    try {
        const response = await axios.get(url);

        if (response.data && response.data.data && Array.isArray(response.data.data)) {
            return {
                data: response.data.data,
                totalCount: response.data.items || response.data.data.length
            };
        }

        if (Array.isArray(response.data)) {

            return {
                data: response.data,
                totalCount: parseInt(response.headers['x-total-count'], 10) || response.data.length
            };
        }

        const fallbackRes = await axios.get(`${API_URL}?status=true`);
        const allData = fallbackRes.data.data || fallbackRes.data;
        const items = Array.isArray(allData) ? allData : [];

        return {
            data: items.slice((page - 1) * limit, page * limit),
            totalCount: items.length
        };

    } catch (error) {
        console.error('API Error:', error);
        return { data: [], totalCount: 0 };
    }
};

export const getUserById = (id) => axios.get(`${API_URL}/${id}`);

export const createUser = (user) => axios.post(API_URL, { ...user, status: true });

export const updateUser = (id, user) => axios.put(`${API_URL}/${id}`, user);

export const softDeleteUser = (id) => {
    return axios.patch(`${API_URL}/${id}`, { status: false });
};
