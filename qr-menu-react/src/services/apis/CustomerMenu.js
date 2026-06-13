import { apiConnecter } from "../axios";

const apiUrl = import.meta.env.VITE_API_URL;

/**
 * Fetch all available menu items for a restaurant (PUBLIC — no auth needed).
 * Uses GET /restaurants/menu-item/public/{restaurantId}
 */
export const fetchPublicMenu = async (restaurantId) => {
    try {
        const response = await apiConnecter("GET", `${apiUrl}/restaurants/menu-item/public/${restaurantId}`);
        return response.data;
    } catch (error) {
        console.error("Fetch public menu error:", error);
        return { success: false, data: [] };
    }
};

export const fetchPublicRestaurant = async (restaurantId) => {
    try {
        const response = await apiConnecter("GET", `${apiUrl}/restaurants/public/${restaurantId}`);
        return response.data;
    } catch (error) {
        console.error("Fetch public restaurant error:", error);
        return { success: false, data: null };
    }
};

/**
 * Maps a single MenuItemDto from the backend to the shape
 * the customer menu components (MenuItem.jsx, etc.) expect.
 *
 * Backend shape:  { id, itemName, price, mealType, category: { id, categoryName }, description, imageUrl, isAvailable }
 * Frontend shape: { id, name, price, type, category, description, image, isAvailable }
 */
export const mapMenuItemToFrontend = (apiItem) => ({
    id: apiItem.id,
    name: apiItem.itemName,
    description: apiItem.description || "",
    price: parseFloat(apiItem.price) || 0,
    image: apiItem.imageUrl || "",
    category: apiItem.category?.categoryName || "Uncategorised",
    categoryId: apiItem.category?.id,
    type: apiItem.mealType === "VEG" ? "veg" : "non-veg",
    isAvailable: apiItem.isAvailable,
});

/**
 * Takes the full API response array and returns mapped items.
 * The public API already filters to available-only on the backend.
 */
export const mapMenuItems = (apiItems) => {
    if (!Array.isArray(apiItems)) return [];
    return apiItems.map(mapMenuItemToFrontend);
};

/**
 * Extracts unique category names from mapped items and prepends "All", appends "Veg", "Non-Veg".
 */
export const extractCategories = (mappedItems) => {
    const uniqueCategories = [...new Set(mappedItems.map((item) => item.category))];
    return ["All", ...uniqueCategories, "Veg", "Non-Veg"];
};
