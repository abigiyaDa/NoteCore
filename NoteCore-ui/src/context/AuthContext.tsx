import { createContext,useContext, useState, useEffect } from "react";
import { loginRequest } from "../api/api";

type AuthContextType = {
    user : string | null;
    token : string | null;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(
        localStorage.getItem("token")
    );
    const [user, setUser] = useState<string | null>(
        localStorage.getItem("user")
    );

    async function login(username: string, password: string) {
        const response = await loginRequest(username, password);

        localStorage.setItem("token", response.token);
        localStorage.setItem("user", username);

        setToken(response.token);
        setUser(username);
    }
    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
   
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}   
