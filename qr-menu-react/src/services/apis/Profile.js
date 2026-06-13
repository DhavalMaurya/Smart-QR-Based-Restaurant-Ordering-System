import { apiConnecter } from "../axios";
import { toast } from "react-toastify";

const apiUrl = import.meta.env.VITE_API_URL;

export const getUserDetails = async () => {
    try {
        const response = await apiConnecter("GET", `${apiUrl}/profile`);
        if (!response?.data?.success) {
            return response?.data;
        }
        return response.data;
    } catch (error) {
        console.error("Get user details error:", error);
        return error?.response?.data;
    }
};

export const changePassword = async ({ currentPassword, newPassword, confirmPassword }) => {
    try {
        const response = await apiConnecter("POST", `${apiUrl}/profile/change-password`, {
            currentPassword,
            newPassword,
            confirmPassword,
        });
        toast.success("Password changed successfully!");
        return { success: true };
    } catch (error) {
        const msg = error?.response?.data?.message || "Failed to change password";
        toast.error(msg);
        return { success: false, message: msg };
    }
};
