import { auth } from "./firebase-config.js";

import {
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

let confirmationResult = null;
let recaptchaVerifier = null;

export async function sendVendorOTP(phoneNumber) {
  try {
    if (!recaptchaVerifier) {
      recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "normal"
        }
      );
    }

    await recaptchaVerifier.render();

    confirmationResult = await signInWithPhoneNumber(
      auth,
      phoneNumber,
      recaptchaVerifier
    );

    return true;

  } catch (error) {
    console.error("OTP Error:", error);

    if (recaptchaVerifier) {
      try {
        await recaptchaVerifier.clear();
      } catch (e) {}

      recaptchaVerifier = null;
    }

    throw error;
  }
}

export async function verifyVendorOTP(otp) {
  if (!confirmationResult) {
    throw new Error("पहले OTP भेजें");
  }

  const result = await confirmationResult.confirm(otp);

  return result.user;
}
