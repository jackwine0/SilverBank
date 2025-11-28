// src/utils/saveUserInfo.js
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export const saveUserInfo = async (user, formData, dwollaCustomerId) => {
  if (!user || !user.uid) throw new Error("Invalid user");

  const userData = {
    firstName: formData.firstName,
    lastName: formData.lastName,
    address: formData.address,
    email: formData.email,
    dob: formData.dob,
    country: formData.country,
    dwollaCustomerId: dwollaCustomerId || null,  // 🔥 Include this
    createdAt: serverTimestamp(),
    profileCompleted: false,
    uid: user.uid,
  };

  await setDoc(doc(db, "users", user.uid), userData);
};
