import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL;

export const getDashboardStats = async (restaurantId) => {
  const response = await apiConnecter("GET", `${apiUrl}/dashboard/stats/${restaurantId}`);
  return response.data;
};
