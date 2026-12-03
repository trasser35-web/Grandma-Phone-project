# Grandma's Phone

A simple phone home screen with large, high-contrast text for calling family, reading and answering messages, sharing photos and checking the calendar. It also warns about scam texts and pop-ups.

## Publish on GitHub Pages

1. Create a new repository on GitHub (for example `grandmas-phone`).
2. Upload **all the files in this folder** to the repository's main branch, including the hidden `.nojekyll` file. Put them at the top level, not inside another folder.
3. In the repository go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/grandmas-phone/`.

## Put it on her iPhone

1. Open the site link in **Safari** on her iPhone.
2. Tap the **Share** button, then **Add to Home Screen**, then **Add**.
3. A "Grandma" icon appears on her Home Screen. It opens full screen like an app and keeps working when the internet is off.

## Personalize it

Open `app.js`. The top section, "Your family's details", is the only part you need to edit:

- `GRANDMA_NAME`: the name in the greeting.
- `FAMILY`: names, relationships, and phone numbers. When a number is filled in (for example `'+15125550123'`), tapping **Yes, call** on a phone opens the real dialer. With `''` it only shows the demo calling screen.
- `MESSAGES`, `PHOTOS`, `EVENTS`: the sample content. For a real photo, add the image file to the repository and set `image: 'photos/beach.jpg'`. Calendar events use `inDays` (0 = today, 1 = tomorrow).

To remove the "Demo: show a scam pop-up" button, delete the line in `app.js` that contains `data-action="popup"`.

## Good to know

- This is a web page. It can't read her real texts, contacts, or calendar, and it can't block real scam links in Messages or Safari. On her iPhone, also turn on **Settings → Apps → Messages → Unknown & Spam** filtering and Safari's **Fraudulent Website Warning**.
- "Read it out loud" and "Tap and speak" use the browser's built-in speech features. Safari on iPhone supports both. Anywhere speech input isn't available, "Tap and speak" fills in a sample reply.
- Everything stays on the device. Nothing is sent to a server.
