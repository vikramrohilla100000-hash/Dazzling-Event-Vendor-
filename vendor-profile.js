import { auth, db } from "./firebase-config.js";

import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

export async function saveVendorProfile(name, businessName, mobile) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("पहले मोबाइल OTP Login करें");
  }

  const q = query(
    collection(db, "vendors"),
    where("authUid", "==", user.uid)
  );

  const result = await getDocs(q);

  const profile = {
    "Vendor Name": name,
    "Business Name": businessName,
    "MOBILE": mobile,
    "Status": "Active",
    authUid: user.uid
  };

  if (!result.empty) {
    await updateDoc(result.docs[0].ref, profile);
  } else {
    await addDoc(collection(db, "vendors"), profile);
  }

  return true;
}
