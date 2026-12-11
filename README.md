# Dabba Story — Editable UI/UX Website Template

A responsive food creator portfolio inspired by the supplied Homely Bites reference layout. It uses Dabba Story branding and the Instagram insights from the supplied media kit.

## Design sections
- Header with logo, navigation and Facebook / Instagram / YouTube / Threads icons
- Hero introduction and social follow card
- Performance ribbon
- Recipe category cards
- Reels / video gallery
- Selected brand collaborations and testimonial area
- Instagram insights and audience demographics
- Paid collaboration banner and enquiry form
- Creator bio, social links and footer

## Publish on GitHub Pages (free)
1. Create a public GitHub repository, e.g. `dabba-story`.
2. Extract this ZIP.
3. Upload `index.html`, `styles.css`, `script.js`, `content.json`, `README.md` and the `assets` folder to the repository root.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select `main` and `/(root)`, then click **Save**.
7. GitHub Pages will provide a public URL such as `https://YOUR-USERNAME.github.io/dabba-story/`.

## Edit the website
1. Open the website and click **Edit website** at the bottom-right.
2. Use the Profile, Social, Insights and Content tabs to change text, images, URLs, brands, audience insights, recipe cards and video cards.
3. Click **Save & preview**. This stores changes in the current browser.
4. Click **Export content.json** to download your edited content.
5. Replace the repository's `content.json` with the exported file and commit the change. GitHub Pages will then publish the changes for every visitor.

**Important:** GitHub Pages is static hosting. The built-in editor saves edits in the browser only; it does not directly write to GitHub or sync edits across visitors. Export the updated `content.json` and upload it to GitHub to publish. A shared online CMS with direct publishing requires a separate backend/CMS.

## Social links
Instagram is prefilled as `@the_dabbastory`. Facebook, YouTube and Threads icons are included; add the official profile URLs in the editor. Do not leave placeholder URLs.

## Insights source
Instagram Professional Dashboard figures transcribed from the supplied Dabba Story media kit:
- 170,091 views; 121,832 viewers; 161,042 non-follower views; 2,008 followers.
- 94.7% views from non-followers; 96.4% audience in India.
- Gender: men 54.2%, women 45.8%.
- Age: 13–17 0.3%; 18–24 11.4%; 25–34 42.1%; 35–44 32.5%; 45–54 10.1%; 55–64 2.6%; 65+ 1.0%.
- Cities: Delhi 3.6%; Ahmedabad 2.8%; Mumbai 2.2%; Pune 2.2%; Chennai 2.0%.
- Languages: Hindi 48.1%; English 26.2%; Gujarati 6.0%; Marathi 5.6%; Tamil 3.5%.
No Facebook or YouTube performance figures were provided, so this template does not invent them.

## Images and video links
The food cards use starter stock photography from Unsplash. Replace these URLs with Dabba Story's own approved photos. Add actual Reel or YouTube URLs to each video card through the editor.

## Enquiry form
The form opens the visitor's default email app using `mailto:`. It does not store submissions in an online database. Connect a form provider/backend if you need enquiries collected automatically.
