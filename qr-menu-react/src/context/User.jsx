import { createContext, useEffect, useState } from "react";
import { getUserDetails } from "../services/apis/Profile";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token") || null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    const fetchUserDetails = async () => {
        setIsAuthLoading(true);
        const response = await getUserDetails();

        if (response?.success) {
            setUser(response.data);
        } else {
            // If token is invalid/expired, log out
            handleLogout();
        }
        setIsAuthLoading(false);
    };

    useEffect(() => {
        if (token) {
            fetchUserDetails();
        } else {
            setIsAuthLoading(false);
        }
    }, [token]);

    useEffect(() => {
        console.log("user", user);
    }, [user]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };

    return (
    <UserContext.Provider value={{ user, setUser, token, setToken, isAuthLoading, handleLogout, fetchUserDetails }}>
            {children}
        </UserContext.Provider>
    );
};