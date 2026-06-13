import { toast } from "react-toastify";
import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL;

export const signUp = async (data) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/auth/signUp`, data);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Sign up error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong during sign up");
        return errorData || { success: false, message: "Network error" };
    }
};

export const login = async (data) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/auth/login`, data);
        if (response.data?.data?.token) {
            localStorage.setItem("token", response.data.data.token);
        }
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Login error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong during login");
        return errorData || { success: false, message: "Network error" };
    }
};

export const verifyEmail = async (token) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/auth/verify-email/${token}`);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Email verification error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong validating email");
        return errorData || { success: false, message: "Network error" };
    }
};

export const forgotPassword = async (email) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/auth/forgot-password/${email}`);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Forgot password error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong sending reset link");
        return errorData || { success: false, message: "Network error" };
    }
};

export const resetPassword = async (data) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/auth/reset-password`, data);
        toast.success(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Reset password error:", error);
        const errorData = error.response?.data;
        toast.error(errorData?.message || "Something went wrong resetting password");
        return errorData || { success: false, message: "Network error" };
    }
};
