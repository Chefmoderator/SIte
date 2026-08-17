import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import * as AuthApi from "./AuthApi";

export function AuthProvider({ children }) {
    const [loading, setLoading] = useState(true);
    const [isAuth, setIsAuth] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        checkUser();
    }, []);

   async function checkUser() {

        try {
            const data = await AuthApi.checkAuth();

           if (data) {
                setUser(data);
                setIsAuth(true);
            } else {
                setUser(null);
                setIsAuth(false);
            }
        } catch (error) {
            console.error(error);
            setUser(null);
            setIsAuth(false);
        } finally {
            setLoading(false);
        }
    }

    async function login(email, password) {
        await AuthApi.login(email, password);

        await checkUser();
    }

    async function register(userData) {
        await AuthApi.register(userData);

        await checkUser();
    }

    async function logout() {
        await AuthApi.logout();

        setUser(null);
        setIsAuth(false);
        setLoading(false);
    }

    return (
        <AuthContext.Provider
            value={{
                loading,
                isAuth,
                user,
                login,
                register,
                logout,
                checkUser
            }}
                    >
            {children}
        </AuthContext.Provider>
    );
}

