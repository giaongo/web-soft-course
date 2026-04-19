import { browser } from "$app/environment";
import { useAuthState } from "$lib/states/authState.svelte.js";

const authState = useAuthState();

const authFetch = async (url, options = {}) => {
    if (!browser) {
        throw new Error("Authenticated fetch can only be used in the browser");
    }

    const token = authState.token;

    if (!token) {
        throw new Error("No authentication token found");
    }

    const headers = {
        ...options.headers,
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
    };

    const response = await fetch(url, {
        ...options,
        headers,
    });

    if (response.status === 401) {
        // Invalid or expired token
        authState.logout();
        window.location.href = "/auth/login";
        throw new Error("Invalid or expired token");
    }

    return response;
};

const parseApiResponse = async (response, fallbackMessage) => {
    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    if (!response.ok) {
        let message = fallbackMessage;

        if (isJson) {
            const errorData = await response.json();
            message = errorData.error || errorData.message || fallbackMessage;
        } else {
            const text = await response.text();
            message = text || fallbackMessage;
        }

        throw new Error(message);
    }

    if (response.status === 204) {
        return null;
    }

    if (isJson) {
        return response.json();
    }

    return null;
};



export { authFetch, parseApiResponse };