import { useState, useEffect } from "react";

// uuid v14 uses a direct default import / named export of v4
function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Manages the guest identity (guestId and guestName) in localStorage.
 * Automatically generates a guestId if one does not exist.
 */
export function useGuestIdentity() {
  const [guestId, setGuestId] = useState("");
  const [guestName, setGuestName] = useState("");

  useEffect(() => {
    // Check local storage for guestId
    let storedId = localStorage.getItem("qr_menu_guest_id");
    if (!storedId) {
      storedId = generateUUID();
      localStorage.setItem("qr_menu_guest_id", storedId);
    }
    setGuestId(storedId);

    // Check local storage for guestName
    const storedName = localStorage.getItem("qr_menu_guest_name");
    if (storedName) {
      setGuestName(storedName);
    }
  }, []);

  const updateGuestName = (name) => {
    if (name && name.trim().length > 0) {
      localStorage.setItem("qr_menu_guest_name", name.trim());
      setGuestName(name.trim());
    }
  };

  return { guestId, guestName, updateGuestName };
}
