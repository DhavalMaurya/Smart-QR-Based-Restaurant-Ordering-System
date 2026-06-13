import { toast } from "react-toastify";
import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8081";

export const placeOrder = async (cartId, restaurantId, tableNumber, items, guestId) => {
  try {
    const response = await apiConnecter("POST", `${apiUrl}/orders/public/place`, {
      cartId,
      restaurantId,
      tableNumber,
      items,
      guestId,
    });
    return response;
  } catch (error) {
    console.error("Error placing order:", error);
    toast.error(error.response?.data?.message || "Failed to place order. Please try again.");
  }
};

export const placeTakeawayOrder = async (restaurantId, customerName, items, guestId) => {
  try {
    const response = await apiConnecter("POST", `${apiUrl}/orders/public/takeaway`, {
      restaurantId,
      customerName,
      items,
      guestId,
    });
    return response;
  } catch (error) {
    console.error("Error placing takeaway order:", error);
    toast.error(error.response?.data?.message || "Failed to place takeaway order. Please try again.");
  }
};

export const fetchPastOrders = async (restaurantId, guestId) => {
  try {
    const response = await apiConnecter("GET", `${apiUrl}/orders/public/past/${restaurantId}/${guestId}`);
    return response;
  } catch (error) {
    console.error("Error fetching past orders:", error);
    return { data: { data: [] } };
  }
};

export const getActiveOrders = async (restaurantId) => {
  try {
    const response = await apiConnecter("GET", `${apiUrl}/orders/active/${restaurantId}`);
    return response;
  } catch (error) {
    console.error("Error fetching active orders:", error);
    throw error;
  }
};

export const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const response = await apiConnecter("PUT", `${apiUrl}/orders/${orderId}/status?status=${newStatus}`);
    return response;
  } catch (error) {
    console.error("Error updating order status:", error);
    toast.error(error.response?.data?.message || "Failed to update order status.");
    throw error;
  }
};

export const getOrderHistory = async (restaurantId, from, to) => {
  try {
    let url = `${apiUrl}/orders/history/${restaurantId}`;
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    if (params.toString()) url += `?${params.toString()}`;
    const response = await apiConnecter("GET", url);
    return response;
  } catch (error) {
    console.error("Error fetching order history:", error);
    return { data: { data: [] } };
  }
};
