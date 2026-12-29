GROWTH TRACKER — iPHONE WEB APP PACKAGE

This package contains a small offline-first web app. It has:
- Food and snack logging
- Meal photo preview and local food-description notes
- AI assistant section prepared for a future secure server connection (AI is not active yet)
- Water cup log (no required target)
- Optional food-group variety check-in
- Gentle habit checklist
- Sleep, mood and tummy journal
- Local browser storage and JSON export
- No calorie counter, calorie target, weight goal, account or analytics

IMPORTANT iPHONE INSTALL NOTES
A Progressive Web App needs to be served from an HTTPS address for its service worker and offline caching to work. These files alone cannot install themselves as a native iOS app.

AI AND PHOTO NOTES
The current build does not send photos to an AI or identify foods automatically. The photo is preview-only; the text description is saved locally. Real AI recognition requires a secure server-side connection configured by a parent/guardian. Never place an AI API key in app.js or other files uploaded to a public website.

To install:
1. Ask a parent/guardian to help publish these files to a private HTTPS host they control.
2. Open that HTTPS address in Safari on the iPhone.
3. Tap Share, then Add to Home Screen.
4. Open it once while online. After that, the app shell can load offline.

PRIVACY
Entries are saved in Safari's local browser storage on that iPhone. They are not synced to a cloud account by this app. Anyone with access to the unlocked phone/browser may be able to access them. Clearing Safari website data can erase entries. Use Export my journal to make a backup.

This is a web app, not an App Store app or a signed native iOS application. A native iOS build requires Xcode on a Mac and an Apple developer signing workflow.


FREE OFFLINE FOOD HELPER
This version includes a basic keyword-based food-group helper. It runs locally and makes no AI or network calls. It does not recognize foods from photos and is not an AI model. It has no subscription, API key, or usage billing.
