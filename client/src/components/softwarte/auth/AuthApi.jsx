const API = "http://127.0.0.1:8000";

export async function checkAuth() {
    try {
        const response = await fetch(`${API}/auth/profile`, {
            method: "GET",
            credentials: "include",
        });

        if (response.status === 401) {
            return null;
        }

        if (!response.ok) {
            throw new Error("Server error");
        }

        return await response.json();

    } catch (error) {
        console.error("Ошибка checkAuth:", error);
        return null;
    }
}

export async function login(email, password) {
    const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
        }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Login failed");
    }

    return await response.json();
}

export async function register(userData) {
    const response = await fetch(`${API}/auth/register`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Register failed");
    }

    return await response.json();
}

export async function logout() {
    await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include",
    });
}