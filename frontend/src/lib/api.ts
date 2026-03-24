const BASE_URL = "/api"; // 🔥 important (use proxy)

export const api = async (
    endpoint: string,
    options: RequestInit = {}
) => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        credentials: "include", // Include cookies in requests
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "API Error");
    }

    return data;
};