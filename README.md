# ExpenseFlow

ExpenseFlow is a static HTML, CSS, and JavaScript expense tracker. It can run as a local browser demo or connect to Firebase Authentication, Cloud Firestore, and Firebase Hosting.

## Connect Firebase

1. Open the [Firebase Console](https://console.firebase.google.com/) and create a project.
2. In Project settings, add a Web app. Copy its Firebase config values into `firebase-config.js`. The web config is public; never paste a service account key into the website.
3. In Build > Authentication > Sign-in method, enable **Email/Password**.
4. In Authentication > Settings > Authorized domains, add `localhost` if you plan to test from a local server. Newer Firebase projects might not include it automatically.
5. In Build > Firestore Database, create a database. Choose a location near your users. Keep `firestore.rules` as the rules file; it lets a signed-in user read and write only `/users/{their-auth-uid}/appData/main`.
6. Install Node.js, then open a terminal in this folder and install the Firebase CLI with `npm install -g firebase-tools`.
7. Run `firebase login`, then `firebase use --add` and select your Firebase project.
8. Deploy the site and its Firestore rules with `firebase deploy --only hosting,firestore:rules`.
9. Open the Hosting URL printed by the CLI, create a test account, and check that sign-in, sign-out, password reset, and saving data work. New accounts start with no transactions, budgets, splits, or recurring items; balances and category totals start at zero.

The Firebase browser SDK is loaded from Google's CDN, so users need an internet connection. Without Firebase values in `firebase-config.js`, the app stays in local demo mode and stores data only in that browser.

The current app stores one state document per user. This keeps the setup simple, but Firestore documents have a 1 MiB size limit; a larger production app should move transactions into separate documents as the history grows.

## Connect a custom domain

Firebase Hosting provides a public `PROJECT_ID.web.app` address after deployment. To use a domain you own:

1. In Firebase Console, open Hosting and choose **Add custom domain**.
2. Enter the domain or subdomain and follow the wizard. It will show the exact TXT and A/CNAME records needed for your domain provider.
3. Add those records at your domain registrar. Keep any ownership TXT record Firebase requests. Wait for DNS verification and SSL certificate setup; this can take several hours and sometimes up to 24 hours.
4. In Firebase Authentication settings, add your custom domain to the authorized domains list so users can sign in from it.

Do not guess DNS values; use the values Firebase shows for your site.

## Files

- `index.html`, `app.js`, `style.css` — app interface and behavior
- `firebase-config.js`, `firebase.js` — Firebase web configuration and sign-in/data connection
- `firestore.rules` — per-user data access rules
- `firebase.json` — Firebase Hosting and Firestore deployment configuration
