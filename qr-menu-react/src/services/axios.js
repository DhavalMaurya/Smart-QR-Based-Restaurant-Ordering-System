import axios from "axios";

// Strip trailing slash from env URL so it never produces double-slash paths
const axiosInstance = new axios.create({});

export const apiConnecter = (method, url, body, header) => {
    let token = localStorage.getItem("token");
    if (token === "null" || token === "undefined") {
        token = null;
    }

    const headers = header ? { ...header } : {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = 'Bearer ' + token;
    }

    return axiosInstance({
        method,
        url,
        data: body,
        headers: headers
    });
};
