import { toast } from "react-toastify";
import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL;

export const joinTableSession = async ({ restaurantId, tableNumber, guestId, guestName }) => {
  try {
    const response = await apiConnecter("POST", `${apiUrl}/session/join`, {
      restaurantId,
      tableNumber,
      guestId,
      guestName,
    });
    return response.data; // ApiResponse<TableSessionDto>
  } catch (error) {
    console.error("Join table session error:", error);
    toast.error(error.response?.data?.message || "Failed to join table session.");
    throw error;
  }
};

export const getActiveSessions = async (restaurantId) => {
  try {
    const response = await apiConnecter("GET", `${apiUrl}/session/restaurant/${restaurantId}/active`);
    return response.data;
  } catch (error) {
    console.error("Get active sessions error:", error);
    toast.error(error.response?.data?.message || "Failed to fetch active sessions.");
    return { success: false, data: [] };
  }
};

export const generateBill = async (sessionId) => {
  try {
    const response = await apiConnecter("GET", `${apiUrl}/session/${sessionId}/bill`);
    toast.success(response.data?.message || "Bill generated successfully");
    return response.data;
  } catch (error) {
    console.error("Generate bill error:", error);
    toast.error(error.response?.data?.message || "Failed to generate bill.");
    throw error;
  }
};

export const closeSession = async (sessionId) => {
  try {
    const response = await apiConnecter("POST", `${apiUrl}/session/${sessionId}/close`);
    toast.success(response.data?.message || "Session closed successfully");
    return response.data;
  } catch (error) {
    console.error("Close session error:", error);
    toast.error(error.response?.data?.message || "Failed to close session.");
    throw error;
  }
};
