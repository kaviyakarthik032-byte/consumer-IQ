import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  Auth,
  User,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth';

// Read Firebase credentials from Vite environment variables
const metaEnv = (import.meta as unknown as { env: Record<string, string | undefined> }).env || {};

export const firebaseConfig = {
  apiKey: metaEnv.VITE_FIREBASE_API_KEY || 'AIzaSyDoWhlYfdr3unU9w9t_tk6x-u_PSivEH8Q',
  authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN || 'consumeriq-2df71.firebaseapp.com',
  projectId: metaEnv.VITE_FIREBASE_PROJECT_ID || 'consumeriq-2df71',
  storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET || 'consumeriq-2df71.firebasestorage.app',
  messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || '31500395415',
  appId: metaEnv.VITE_FIREBASE_APP_ID || '1:31500395415:web:c25dc61b882307a241dad2'
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey !== 'your-firebase-api-key'
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    // Explicitly set browserLocalPersistence to preserve login state across browser tabs & reloads
    setPersistence(auth, browserLocalPersistence).catch((err) => {
      console.warn('Firebase auth persistence warning:', err);
    });
  } catch (err) {
    console.error('Failed to initialize Firebase Auth:', err);
  }
}

export { auth };

export interface FirebaseAuthResponse {
  user: User | null;
  error?: string | null;
  isUnverified?: boolean;
  isUnauthorizedDomain?: boolean;
  unauthorizedHostname?: string;
}

/**
 * Get current browser hostname safely
 */
export function getCurrentHostname(): string {
  if (typeof window !== 'undefined' && window.location) {
    return window.location.hostname || 'localhost';
  }
  return 'localhost';
}

/**
 * Cleanly translate Firebase error codes to user-friendly messages
 */
export function formatFirebaseAuthError(err: any): { message: string; isUnauthorizedDomain: boolean; hostname: string } {
  const currentHost = getCurrentHostname();
  const code = err?.code || '';
  const rawMsg = err?.message || '';

  if (code === 'auth/unauthorized-domain' || rawMsg.includes('unauthorized-domain')) {
    console.warn(
      `[Firebase Auth Warning] The hostname "${currentHost}" is not listed in authorized domains for project "${firebaseConfig.projectId}".\n` +
      `To resolve: Go to Firebase Console -> Authentication -> Settings -> Authorized Domains -> Add "${currentHost}".`
    );
    return {
      message: 'This app domain is not yet authorized in Firebase Authentication.',
      isUnauthorizedDomain: true,
      hostname: currentHost
    };
  }

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return {
      message: 'Google sign-in was cancelled.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  if (code === 'auth/popup-blocked') {
    return {
      message: 'Please allow popups and try again.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/user-not-found' ||
    code === 'auth/wrong-password' ||
    code === 'auth/invalid-login-credentials'
  ) {
    return {
      message: 'Email or password is incorrect.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  if (code === 'auth/email-already-in-use') {
    return {
      message: 'An account with this email already exists. Please sign in instead.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  if (code === 'auth/invalid-email') {
    return {
      message: 'Please enter a valid email address.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  if (code === 'auth/weak-password') {
    return {
      message: 'Password should be at least 6 characters.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  if (code === 'auth/too-many-requests') {
    return {
      message: 'Too many failed attempts. Please try again in a few minutes or reset your password.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  if (code === 'auth/user-disabled') {
    return {
      message: 'This user account has been disabled. Please contact support.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  if (code === 'auth/network-request-failed') {
    return {
      message: 'Network error. Please check your internet connection and try again.',
      isUnauthorizedDomain: false,
      hostname: currentHost
    };
  }

  return {
    message: rawMsg || 'Authentication request failed. Please try again.',
    isUnauthorizedDomain: false,
    hostname: currentHost
  };
}

/**
 * Sign up with Email and Password via Firebase Auth
 * Automatically sets display name, sends verification email, and signs out unverified session
 */
export async function signUpWithEmail(
  email: string,
  password: string,
  name?: string
): Promise<FirebaseAuthResponse> {
  if (!auth) {
    return {
      user: null,
      error: 'Firebase Auth is not configured.'
    };
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (name && user) {
      await updateProfile(user, {
        displayName: name.trim()
      });
    }

    // Send verification email immediately
    if (user) {
      await sendEmailVerification(user);
    }

    // Sign out user immediately so unverified sessions cannot access protected areas
    await signOut(auth);

    return {
      user: null,
      isUnverified: true
    };
  } catch (err: any) {
    const formatted = formatFirebaseAuthError(err);
    return {
      user: null,
      error: formatted.message,
      isUnauthorizedDomain: formatted.isUnauthorizedDomain,
      unauthorizedHostname: formatted.hostname
    };
  }
}

/**
 * Sign in with Email and Password via Firebase Auth
 * Checks whether the email has been verified and blocks unverified users
 */
export async function signInWithEmail(
  email: string,
  password: string
): Promise<FirebaseAuthResponse> {
  if (!auth) {
    return {
      user: null,
      error: 'Firebase Auth is not configured.'
    };
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Reload user to obtain freshest email verification status
    await user.reload();

    if (!user.emailVerified) {
      // Must sign out immediately to enforce email verification requirement
      await signOut(auth);
      return {
        user: null,
        error: 'Please verify your email before signing in.',
        isUnverified: true
      };
    }

    return {
      user,
      isUnverified: false
    };
  } catch (err: any) {
    const formatted = formatFirebaseAuthError(err);
    return {
      user: null,
      error: formatted.message,
      isUnauthorizedDomain: formatted.isUnauthorizedDomain,
      unauthorizedHostname: formatted.hostname
    };
  }
}

/**
 * Sign in with Google using Firebase GoogleAuthProvider
 */
export async function signInWithGoogle(): Promise<FirebaseAuthResponse> {
  if (!auth) {
    return {
      user: null,
      error: 'Firebase Auth is not configured.'
    };
  }

  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const result = await signInWithPopup(auth, provider);
    return {
      user: result.user,
      isUnverified: false
    };
  } catch (err: any) {
    const formatted = formatFirebaseAuthError(err);
    return {
      user: null,
      error: formatted.message,
      isUnauthorizedDomain: formatted.isUnauthorizedDomain,
      unauthorizedHostname: formatted.hostname
    };
  }
}

/**
 * Resend verification email
 */
export async function resendVerificationEmail(
  email: string,
  password?: string
): Promise<{ success?: boolean; error?: string; isUnauthorizedDomain?: boolean }> {
  if (!auth) {
    return { error: 'Firebase Auth is not configured.' };
  }

  try {
    let targetUser = auth.currentUser;

    if (!targetUser && email && password) {
      try {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        targetUser = cred.user;
      } catch (signErr: any) {
        const formatted = formatFirebaseAuthError(signErr);
        return { error: formatted.message, isUnauthorizedDomain: formatted.isUnauthorizedDomain };
      }
    }

    if (targetUser) {
      await sendEmailVerification(targetUser);
      // Ensure we don't leave unverified user logged in
      await signOut(auth);
      return { success: true };
    }

    return { error: 'Please enter your password to resend verification email.' };
  } catch (err: any) {
    const formatted = formatFirebaseAuthError(err);
    return { error: formatted.message, isUnauthorizedDomain: formatted.isUnauthorizedDomain };
  }
}

/**
 * Send password reset email
 */
export async function sendPasswordReset(
  email: string
): Promise<{ success?: boolean; error?: string; isUnauthorizedDomain?: boolean }> {
  if (!auth) {
    return { error: 'Firebase Auth is not configured.' };
  }

  if (!email || !email.includes('@')) {
    return { error: 'Please enter a valid email address.' };
  }

  try {
    await sendPasswordResetEmail(auth, email.trim());
    return { success: true };
  } catch (err: any) {
    const formatted = formatFirebaseAuthError(err);
    return { error: formatted.message, isUnauthorizedDomain: formatted.isUnauthorizedDomain };
  }
}

/**
 * Check if the user has completed email verification by attempting a clean credentials check
 */
export async function verifyUserEmailStatus(
  email: string,
  password?: string
): Promise<FirebaseAuthResponse> {
  if (!auth) {
    return { user: null, error: 'Firebase Auth is not configured.' };
  }

  try {
    if (auth.currentUser) {
      await auth.currentUser.reload();
      if (auth.currentUser.emailVerified) {
        return { user: auth.currentUser, isUnverified: false };
      }
    }

    if (email && password) {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      await cred.user.reload();
      if (cred.user.emailVerified) {
        return { user: cred.user, isUnverified: false };
      }
      await signOut(auth);
      return {
        user: null,
        error: 'Email is not verified yet. Please click the confirmation link in your inbox and try again.',
        isUnverified: true
      };
    }

    return {
      user: null,
      error: 'Please sign in with your email and password to verify your account.',
      isUnverified: true
    };
  } catch (err: any) {
    const formatted = formatFirebaseAuthError(err);
    return {
      user: null,
      error: formatted.message,
      isUnauthorizedDomain: formatted.isUnauthorizedDomain,
      unauthorizedHostname: formatted.hostname
    };
  }
}

/**
 * Sign out user via Firebase
 */
export async function signOutUser(): Promise<{ error?: string }> {
  if (!auth) {
    return {};
  }

  try {
    await signOut(auth);
    return {};
  } catch (err: any) {
    const formatted = formatFirebaseAuthError(err);
    return { error: formatted.message };
  }
}
