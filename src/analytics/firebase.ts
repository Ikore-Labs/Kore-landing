import type {
  Analytics,
  logEvent as firebaseLogEvent
} from 'firebase/analytics'
import { hasAnalyticsConsent, subscribeConsentChange } from './consent'

/**
 * Firebase Environment Variables Config
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
}

/** Firebase's own code, plus the running Analytics it created. */
export interface LoadedAnalytics {
  analytics: Analytics
  logEvent: typeof firebaseLogEvent
}

let loading: Promise<LoadedAnalytics | null> | null = null

/**
 * Checks if valid Firebase credentials are provided in environment variables.
 */
export function hasValidFirebaseConfig(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.measurementId &&
    !firebaseConfig.apiKey.includes('Placeholder')
  )
}

/**
 * Downloads and starts Firebase. Kept out of the main script, so people who have
 * not accepted analytics never download it.
 */
async function load(): Promise<LoadedAnalytics | null> {
  const [{ initializeApp, getApps }, { getAnalytics, isSupported, logEvent }] =
    await Promise.all([import('firebase/app'), import('firebase/analytics')])

  if (!(await isSupported())) {
    console.warn(
      '[Firebase Analytics] Analytics is not supported in this browser environment.'
    )
    return null
  }
  // Consent may have been withdrawn while the code was downloading.
  if (!hasAnalyticsConsent()) {
    loading = null
    return null
  }

  const analytics = getAnalytics(getApps()[0] ?? initializeApp(firebaseConfig))
  if (import.meta.env.DEV) {
    console.log(
      '[Firebase Analytics] Initialized successfully with GA4 Measurement ID:',
      firebaseConfig.measurementId
    )
  }
  return { analytics, logEvent }
}

/**
 * Singleton Firebase Analytics initialization — guarded by privacy consent & browser support.
 * Events that arrive while it is starting wait for the same promise, so none are lost.
 */
export async function getAnalyticsInstance(): Promise<LoadedAnalytics | null> {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return null

  if (!hasValidFirebaseConfig()) {
    console.warn(
      '[Firebase] Missing or placeholder environment variables. Set VITE_FIREBASE_API_KEY and VITE_FIREBASE_MEASUREMENT_ID in .env'
    )
    return null
  }

  loading ??= load().catch((err) => {
    console.error('[Firebase Analytics] Error initializing Analytics:', err)
    // Lets the next event try again, for example after a dropped connection.
    loading = null
    return null
  })
  return loading
}

/**
 * Subscribe to consent changes to dynamically initialize Analytics as soon as user accepts consent.
 */
if (typeof window !== 'undefined') {
  subscribeConsentChange((prefs) => {
    if (prefs.analytics) getAnalyticsInstance()
  })
}
