import axios from "axios";
import { BASE_URL } from "./BackendUrl";

const api = axios.create({ baseURL: BASE_URL });
// Automatically attach the token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Handle invalid or expired tokens globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");

            if (window.location.pathname !== "/login") {
                window.location.replace("/login");
            }
        }
        return Promise.reject(error);
    }
);

axios.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {

        if (error.response?.status === 304) {
            return error.response;
        }

        return Promise.reject(error);
    }
);

export default api;



// import { BASE_URL } from "./BackendUrl";

// export const apiFetch = async (endpoint, options = {}) => {
//     const token = localStorage.getItem("token");
//     const response = await fetch(`${BASE_URL}${endpoint}`, {
//         ...options,
//         headers: {
//             ...options.headers,
//             Authorization: token || "",
//         },
//     });

//     if (response.status === 401) {
//         localStorage.removeItem("token");
//         window.location.replace("/login");
//         return null;
//     }

//     return response;
// };



