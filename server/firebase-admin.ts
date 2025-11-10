import admin from "firebase-admin";

let initialized = false;
let initError: Error | null = null;

export function getAdminApp() {
  if (!initialized) {
    try {
      const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
      if (serviceAccountJson) {
        try {
          const cred = admin.credential.cert(JSON.parse(serviceAccountJson));
          admin.initializeApp({ credential: cred });
          console.log("[Firebase Admin] Initialized with service account");
        } catch (e) {
          console.error("[Firebase Admin] Failed to parse service account JSON:", e);
          throw e;
        }
      } else {
        console.warn("[Firebase Admin] No FIREBASE_SERVICE_ACCOUNT_JSON, trying default credentials");
        admin.initializeApp();
      }
      initialized = true;
    } catch (e) {
      console.error("[Firebase Admin] Initialization failed:", e);
      initError = e as Error;
    }
  }

  if (initError) {
    throw initError;
  }

  return admin.app();
}

export function getFirestore() {
  return getAdminApp().firestore();
}

export async function verifyIdToken(idToken: string) {
  try {
    const auth = getAdminApp().auth();
    const decoded = await auth.verifyIdToken(idToken);
    console.log("[Firebase Admin] Token verified for user:", decoded.uid);
    return decoded;
  } catch (e) {
    console.error("[Firebase Admin] Token verification failed:", e);
    throw e;
  }
}
