# Queen GV – Website

Plain HTML, CSS and JavaScript. No build step needed.

```
queen-gv/
├── index.html      ← the page
├── style.css       ← design (colours at the top under :root)
├── script.js       ← EDIT CONFIG at the top + Tamil text
├── backend/
│   └── Code.gs     ← Google Sheets backend (paste into Apps Script)
├── images/
│   ├── logo.svg    ← crown logo / favicon
│   └── hero.svg    ← hero background (replace with a real photo if you like)
└── README.md
```

## 1. Put in your details (2 minutes)

Open `script.js` and edit the `CONFIG` block at the top:

| Setting | Example |
|---|---|
| `phone` | `"+919876543210"` |
| `whatsapp` | `"919876543210"` (digits only) |
| `instagram` | `"queengv_madurai"` (no @) |
| `email` | `"queengv@gmail.com"` |
| `address` | `"12, Main Road, Anna Nagar, Madurai – 625020"` |
| `hours` | `"Mon–Sun, 9 AM – 7 PM"` |

Every phone link, WhatsApp button, Instagram link and the footer update automatically.

## 2. Save registrations to Google Sheets (Excel)

Every rider who registers becomes a new row in your Google Sheet. You can download it as Excel any time (*File → Download → Microsoft Excel (.xlsx)*).

**One-time setup (about 5 minutes):**

1. Open https://sheets.google.com → create a **Blank spreadsheet** → name it `Queen GV Registrations`.
2. In the sheet: **Extensions → Apps Script**.
3. Delete everything in the editor and paste the full contents of **`backend/Code.gs`**.
   - Optional: put your email in `NOTIFY_EMAIL` to get an email for every new rider.
4. Click **Save** (💾). In the function box at the top select **`setup`** → click **▶ Run**.
   - Google asks for permission → *Review permissions* → choose your account → *Advanced* → *Go to project (unsafe)* → *Allow*. (This is normal for your own script.)
   - Go back to the sheet: a purple-header **Registrations** tab is now created.
5. **Deploy → New deployment** → gear icon → **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** → copy the **Web app URL** (ends with `/exec`).
6. Open `script.js` → paste the URL into `googleSheetsUrl`:
   ```js
   googleSheetsUrl: "https://script.google.com/macros/s/AKfy..../exec"
   ```
7. Upload the website again. Done ✔

**Check it:** open the Web app URL in your browser – you should see `{"ok":true,...}`. Then submit a test registration on your live site and watch the row appear.

**What the sheet gives you:**
- Columns: S.No, Submitted (India time), Full Name, Mobile, WhatsApp, Age, Area, Own Bike, Driving Licence, Shift, Experience, Message, Consent, **Status**, **Duplicate?**, Notes
- **Status** dropdown for your team: New → Called → Documents Verified → Bike Assigned → Joined / Not Interested. Each row is coloured by status.
- **Duplicate?** shows "Yes" if the same mobile number registered before.

**If you change `Code.gs` later:** Deploy → *Manage deployments* → ✏️ edit → Version: *New version* → Deploy (the URL stays the same).

**Other options (instead of Google Sheets):**
- *Email via Formspree*: create a free form at https://formspree.io and paste its URL into `formspreeEndpoint` (leave `googleSheetsUrl` empty).
- *Nothing set*: the form opens WhatsApp with the rider's details, sent to your WhatsApp number.

## 3. Optional edits

- **Fuel / incentive card**: in `index.html`, search `EDIT:` — delete that card if not offered.
- **Earnings FAQ**: search `EDIT: update earnings` to add real figures (update the Tamil text `a2` in `script.js` too).
- **Hero photo**: put a photo at `images/hero.jpg` and change `images/hero.svg` → `images/hero.jpg` in `index.html` (hero section). Use your own rider photo (no Zomato logo visible).
- **Colours**: `--purple` and `--gold` at the top of `style.css`.

## 4. Host it

- **Netlify**: drag the `queen-gv` folder onto https://app.netlify.com/drop
- **GitHub Pages**: push the files to a repo → *Settings → Pages* → deploy from `main` branch.
- **Hostinger**: File Manager → `public_html` → upload all files (keep `images/` folder).
