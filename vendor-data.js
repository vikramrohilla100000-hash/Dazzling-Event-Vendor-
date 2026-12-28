import { auth, db } from "./firebase-config.js";

import {
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

export async function getEvents() {
  const result = await getDocs(collection(db, "events"));

  return result.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}
  const result = await getDocs(q);

  return result.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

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
