import axios from 'axios';

/**
 * Shared Axios instance for the Laravel API.
 *
 * Requests use the relative URL /api/... . The React dev server proxy
 * (see "proxy" in package.json) forwards them to http://127.0.0.1:8000.
 * The session cookie stays on the same origin, so login works.
 */
const api = axios.create({
    baseURL: '/api',
    timeout: 10000,
    withCredentials: true,
    headers: {
        Accept: 'application/json',
    },
});

/**
 * Read a simple error message from a Laravel JSON response.
 * Laravel sends validation errors in data.errors, and other errors
 * (for example a wrong password) in data.message.
 */
export function getErrorMessage(error, fallback) {
    const data = error.response?.data;

    if (data?.errors) {
        const firstField = Object.values(data.errors)[0];
        if (firstField?.length) {
            return firstField[0];
        }
    }

    return data?.message || fallback;
}

export default api;
