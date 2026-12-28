import { auth, db } from "./firebase-config.js";

import {
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

// सभी Active Events
export async function getEvents() {
  const q = query(
    collection(db, "events"),
    where("Status", "==", "Active")
  );

  const result = await getDocs(q);

  return result.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

// किसी Event के सभी Stalls
export async function getStalls(eventName) {
  const q = query(
    collection(db, "stalls"),
    where("Event Name", "==", eventName)
  );

  const result = await getDocs(q);

  return result.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

// Vendor की अपनी Bookings
export async function getMyBookings() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Login required");
  }

  const q = query(
    collection(db, "bookings"),
    where("Vendor UID", "==", user.uid)
  );

  const result = await getDocs(q);

  return result.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}
