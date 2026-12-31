// The only file you need to edit for links and settings.
export const CONFIG = {
  // LAUNCH DAY: add your links below, then change this to true and build again.
  // The waitlist disappears and the site shows download and web app buttons.
  launched: false,
  apps: {
    buy: { ios: '', android: '', web: '' },
    sell: { ios: '', android: '', web: '' }
  },
  // Where waitlist sign ups are sent. Set NEXT_PUBLIC_WAITLIST_ENDPOINT in Vercel, or in .env.local on your computer.
  // Leave empty and the form opens an email to `email` instead.
  signupUrl: process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT || '',
  // Where driver sign ups are sent (POST, JSON: { role: 'driver', vehicle, name, phone, location }).
  // Leave empty and the driver form opens WhatsApp instead.
  driverSignupUrl: '',
  email: 'info@kore.ng',
  whatsapp: 'https://wa.me/2349021204151',
  social: {
    Instagram: 'https://www.instagram.com/koreagric/',
    TikTok: 'https://tiktok.com/@koreagric',
    X: 'https://x.com/koreagric',
    Facebook: 'https://www.facebook.com/koreagric',
    LinkedIn: 'https://linkedin.com/company/koreagric',
    Threads: 'https://threads.net/@koreagric'
  }
}
