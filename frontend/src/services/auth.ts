
// Authentication API functions:
import { api } from "../lib/api";

// Login function
export const login = async (email: string, password: string) => {
    return api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    });
};

// Register function
export const register = async (email: string, password: string) => {
    return api("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    });
};

export const logout = () => {
    return api("/auth/logout", {
        method: "POST",
    });
};