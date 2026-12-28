import { auth, db } from "./firebase-config.js";

import {
  doc,
  collection,
  runTransaction,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

export async function requestStallBooking(
  stallId,
  eventName,
  stallPart,
  amount
) {
  const user = auth.currentUser;

  if (!user) throw new Error("पहले Login करें");

  const stallRef = doc(db, "stalls", stallId);
  const bookingRef = doc(collection(db, "bookings"));

  return await runTransaction(db, async (transaction) => {
    const stallSnap = await transaction.get(stallRef);

    if (!stallSnap.exists()) {
      throw new Error("Stall नहीं मिला");
    }

    const stall = stallSnap.data();

    if (String(stall["Status"] || "").trim() !== "Available") {
      throw new Error("यह Stall उपलब्ध नहीं है");
    }

    if (stallPart === "Full") {
      if (
        stall.halfAStatus === "Pending" ||
        stall.halfBStatus === "Pending" ||
        stall.halfAStatus === "Booked" ||
        stall.halfBStatus === "Booked"
      ) {
        throw new Error("Stall का आधा हिस्सा पहले से बुक है");
      }

      transaction.update(stallRef, {
        "Status": "Pending",
        halfAStatus: "Pending",
        halfBStatus: "Pending"
      });
    } 
    
    else if (stallPart === "Half-A" || stallPart === "Half-B") {
      if (stall.stallType !== "split") {
        throw new Error("यह Stall विभाजित नहीं है");
      }

      const field = stallPart === "Half-A"
        ? "halfAStatus"
        : "halfBStatus";

      if (stall[field] !== "Available") {
        throw new Error("यह हिस्सा उपलब्ध नहीं है");
      }

      transaction.update(stallRef, {
        [field]: "Pending"
      });
    } 
    
    else {
      throw new Error("गलत Stall विकल्प");
    }

    transaction.set(bookingRef, {
      "Event Name": eventName,
      "Stall Number": stall["Stall Number"],
      "Vendor UID": user.uid,
      "Booking Amount": String(amount),
      "Advance Payment": "0",
      "Booking Status": "Pending",
      "Vendor Name": user.displayName || "",
      "stallPart": stallPart,
      "paymentStatus": "Unpaid",
      "Booking Date": new Date().toISOString().slice(0, 10),
      createdAt: serverTimestamp()
    });

    return bookingRef.id;
  });
}
