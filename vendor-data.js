import { auth, db } from "./firebase-config.js";

import {
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";


export async function getEvents() {
  console.log("Firebase User:", auth.currentUser?.uid);
  console.log("Reading Collection: Event");

  const result = await getDocs(collection(db, "Event"));

  console.log("Events Found:", result.size);

  return result.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

export async function getStalls(eventName) {
  const q = query(
    collection(db, "Stalls"),
    where("Event Name", "==", eventName)
  );

  const result = await getDocs(q);

  return result.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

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
