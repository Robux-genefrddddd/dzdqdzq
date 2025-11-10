import admin from "firebase-admin";

let initError: Error | null = null;

export function getAdminApp() {
  // Check if app already exists
  const existingApps = admin.apps;
  if (existingApps && existingApps.length > 0) {
    return existingApps[0]!;
  }

  try {
    const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (serviceAccountJson) {
      try {
        const cred = admin.credential.cert(JSON.parse(serviceAccountJson));
        const app = admin.initializeApp({ credential: cred });
        console.log("[Firebase Admin] Initialized with service account");
        return app;
      } catch (e) {
        console.error(
          "[Firebase Admin] Failed to parse service account JSON:",
          e,
        );
        throw e;
      }
    } else {
      console.warn(
        "[Firebase Admin] No FIREBASE_SERVICE_ACCOUNT_JSON, trying default credentials",
      );
      const app = admin.initializeApp();
      return app;
    }
  } catch (e) {
    console.error("[Firebase Admin] Initialization failed:", e);
    initError = e as Error;
    throw e;
  }
}

export function getFirestore() {
  return getAdminApp().firestore();
}

export async function verifyIdToken(idToken: string) {
  try {
    const app = getAdminApp();
    const auth = app.auth();
    const decoded = await auth.verifyIdToken(idToken);
    console.log("[Firebase Admin] Token verified for user:", decoded.uid);
    return decoded;
  } catch (e) {
    console.error("[Firebase Admin] Token verification failed:", e);
    throw e;
  }
}
