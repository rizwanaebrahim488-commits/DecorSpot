# DecorSpot 2.0 — Comprehensive Portrait & Commercial Photography Studio

A luxury, boutique photography studio website and built-in Admin CMS for **DecorSpot 2.0** located in Parolil Building, near HM Training School, Randarkara, Muvattupuzha P.O., Kerala – 686673.

Specializing in **all types of photoshoots**:
- 👶 **Newborn & Baby Portraits** (Signature hospital-grade sanitized 28°C suite, 100% baby-led pacing)
- 🌸 **Maternity & Motherhood Stories** (Designer gowns, glowing natural light, partner & family bump portraits)
- 💍 **Pre-Wedding & Couples Photography** (Cinematic love stories, picturesque outdoor Kerala spots & aesthetic studio sets)
- 🎂 **Pre-Birthday Shoot** (Bespoke whimsical theme backdrops, fun milestone celebration setups, playful portraits)
- 💼 **Commercial, Fashion & Brand Imagery** (Studio 4K strobe lighting, product styling, e-commerce, lookbooks, executive profiles)
- 👨‍👩‍👧‍👦 **Family & Generational Portraits** (Natural, unforced connection celebrating generations together)

---

## 🌟 Key Features

1. **Brand Identity & Aesthetic Architecture**:
   - Built around the official brand emblem: `canva_preview.jpg` / `logo.jpg`.
   - Editorial typography utilizing Google Fonts: `Fraunces` (warm editorial display serif), `DM Sans` (clean modern body), and `Space Mono` (bespoke studio badge monospace).
   - Soothing, high-end organic color palette (Sage `#d8e1d6`, Warm Linen `#f5ecdf`, Biscuit `#e9d7c7`, Terracotta `#c6856d`, Soft Ochre `#eecf79`, Deep Forest Evergreen `#253f35`).

2. **Full Studio Specializations Section (`#services`)**:
   - Dedicated interactive section presenting all 6 photoshoot services.
   - Each card features custom imagery, category tag, badge, description, bullet inclusions, and direct 1-click WhatsApp enquiry with pre-filled session text.

3. **Multi-Category Filterable Gallery (`#gallery`)**:
   - Bento masonry layout with category filter pills: *All Stories*, *Newborn & Baby*, *Maternity & Motherhood*, *Pre-Wedding & Couples*, *Pre-Birthday*, *Commercial & Brand*, and *Family & Details*.
   - Interactive full-screen Lightbox modal with zoom and captions.

4. **Multi-Category Packages (`#packages`)**:
   - Filterable collections covering *Newborn*, *Maternity*, *Pre-Wedding*, *Pre-Birthday*, *Commercial*, *Custom Mades*, and *Outdoors*.
   - Includes transparent highlights, popular badges ("Most Cherished"), and 1-click WhatsApp booking buttons.

5. **Customer Leads & WhatsApp Integration**:
   - WhatsApp Number: **`+91 88912 36399`** (`wa.me/918891236399`)
   - Interactive Enquiry Form saves leads into the **Admin Panel Inbox** (`localStorage`) and offers 1-click personalized WhatsApp chat launch.
   - Instagram: **`@decorspot2.0`** with 1-click clipboard copy.
   - Google Maps Location: [Parolil Building, Near HM Training School, Randarkara, Muvattupuzha – 686673](https://maps.app.goo.gl/cPeBJjtVVJp8Q8dy6).

---

## ⚙️ Studio Admin Panel & CMS (`admin.html`)

A complete web-based Content Management System that allows the studio owner to edit all website details without writing code:

### How to Access:
- **Local Node Server (`node server.js`):** Open `http://localhost:3000/admin.html`. On first launch, create your studio admin login through First-Time Setup; credentials are stored locally in `.admin-auth.json` (excluded from Git via `.gitignore`) using salted `scrypt` password hashes and `HttpOnly` session cookies.
- **VS Code Live Server (`127.0.0.1:5500` / `localhost`):** Works in local preview mode with browser-hashed setup (`SHA-256`) and zero hardcoded passwords.
- **Vercel Hosting (`/api/auth/*` & `/api/data`):**
  1. In **Vercel Dashboard → Project Settings → Environment Variables**, add:
     - `ADMIN_EMAIL` (your admin login email)
     - `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH` in `salt:hex` format)
     - `SESSION_SECRET` (any long random string)
  2. *(Optional for live CMS edits across devices on Vercel)* Connect **Upstash Redis / Vercel KV** and set `KV_REST_API_URL` and `KV_REST_API_TOKEN`, then redeploy.

### Admin Capabilities:
1. **📬 Customer Inquiries & Leads**:
   - Review leads submitted by clients through the website form.
   - View Client Name, Phone, Session Type, Preferred Date / Notes, and Submission Time.
   - Click **"WhatsApp"** to open a pre-filled direct reply to the client.
   - Update lead status (*New*, *Contacted*, *Booked*) or export leads as a CSV file.
2. **📸 Photoshoot Services Manager**:
   - Edit the 6 photoshoot types (title, description, image, badge, highlights list, custom WhatsApp message).
   - Add new services or remove services.
3. **🖼️ Gallery Photos Manager**:
   - Upload new photos via drag-and-drop or file picker (supports multiple files, auto-stored as Base64 in browser memory).
   - Add photos via Image URL.
   - Filter by category, edit captions, alt text, category, or grid size.
   - Delete photos.
4. **🎁 Packages & Pricing Manager**:
   - Edit existing packages across all categories or add new packages.
   - Customize highlights, popular highlight badge, and button colors.
5. **🏛️ Studio Details & Hero Branding**:
   - Edit Studio Name, Subtitle, Hero Eyebrow, Hero Tagline, Hero Body, and Booking Note.
   - Toggle studio amenities (Sanitized suite, climate control, baby-led, luxury wardrobe, commercial rig, outdoor sets).
6. **📱 WhatsApp Integration**:
   - Update WhatsApp numbers and default enquiry messages across all site buttons.
7. **❓ FAQs Manager**:
   - Add, edit, or delete questions and answers.
8. **🔒 Password & Security**:
   - **Change Admin Password**: Update your server-side administrator password using your current password.

---

## 🚀 How to Launch and View

1. **Start Local Server**: Run `node server.js` in the project directory.
2. **Public Website**: Open `http://localhost:3000/` in your browser.
3. **Admin Panel**: Open `http://localhost:3000/admin.html` in your browser.
