# 🏥 AppointEase — Appointment Booking App
> Built with React + Node.js + MongoDB

---

## 📱 WHAT APPS DO YOU NEED TO INSTALL

Install these on your computer FIRST:

1. **Node.js** → https://nodejs.org (download LTS version)
2. **VS Code** → https://code.visualstudio.com (to write/edit code)
3. **Git** → https://git-scm.com (to upload code to GitHub)

That's it! Nothing else needed.

---

## 🗄️ STEP 1 — Setup Free MongoDB Database (5 minutes)

1. Go to https://mongodb.com/atlas → Click "Try Free"
2. Sign up with Google or Email
3. Choose FREE tier (M0 Sandbox)
4. Select region: Mumbai (ap-south-1)
5. Click "Create Cluster"
6. Go to "Database Access" → Add User → set username & password
7. Go to "Network Access" → Add IP → click "Allow Access from Anywhere"
8. Go to "Clusters" → click "Connect" → "Connect your application"
9. Copy the connection string — looks like:
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/

---

## ⚙️ STEP 2 — Setup Backend

Open terminal, go to the backend folder:

```bash
cd appointease/backend
npm install
```

Create your .env file:
```bash
# On Windows:
copy .env.example .env

# On Mac/Linux:
cp .env.example .env
```

Open .env in VS Code and fill in:
- MONGO_URI = your MongoDB connection string from Step 1
- JWT_SECRET = any random text like "mySecretKey123abc"
- ADMIN_EMAIL = the email you want to use to login to admin
- ADMIN_PASSWORD = the password you want for admin
- EMAIL_USER = your Gmail address
- EMAIL_PASS = your Gmail App Password (see below)
- BUSINESS_NAME = your client's business name

### How to get Gmail App Password:
1. Go to myaccount.google.com
2. Security → 2-Step Verification (enable it)
3. Security → App Passwords
4. Select "Mail" → Generate
5. Copy the 16-character password → paste in EMAIL_PASS

Run the backend:
```bash
npm run dev
```

You should see:
✅ MongoDB Connected
🚀 Server running on http://localhost:5000

---

## ⚛️ STEP 3 — Setup Frontend

Open a NEW terminal window:

```bash
cd appointease/frontend
npm install
npm start
```

The app opens automatically at http://localhost:3000 🎉

---

## 🌐 STEP 4 — Deploy to the Internet (FREE)

### Deploy Backend on Render.com:
1. Push your code to GitHub (see Step 5 below)
2. Go to https://render.com → Sign up
3. Click "New" → "Web Service"
4. Connect your GitHub repo → select the backend folder
5. Set:
   - Build Command: npm install
   - Start Command: node server.js
6. Add all your .env variables in "Environment" section
7. Click Deploy → Wait 2 minutes
8. You get a URL like: https://appointease-abc123.onrender.com
   → COPY THIS URL

### Deploy Frontend on Vercel:
1. Open frontend/src/api.js
2. Change the REACT_APP_API_URL to your Render URL:
   const API_BASE = "https://appointease-abc123.onrender.com/api";
3. Go to https://vercel.com → Sign up
4. Click "New Project" → Import your GitHub repo
5. Set Root Directory to "frontend"
6. Click Deploy
7. You get a URL like: https://appointease.vercel.app ✅

---

## 📤 STEP 5 — Upload to GitHub

```bash
# In the appointease folder:
git init
git add .
git commit -m "first commit"

# Go to github.com → New Repository → copy the repo URL
git remote add origin https://github.com/yourusername/appointease.git
git push -u origin main
```

---

## 🌍 STEP 6 — Custom Domain for Client (Optional)

1. Buy domain from https://namecheap.com (~₹600/year)
2. In Vercel → go to your project → Settings → Domains
3. Add your domain → follow DNS instructions
4. Done! App runs on www.yourclientdomain.com ✅

---

## 💰 HOW TO SELL THIS ON FIVERR & FREELANCER

### Create Fiverr Gig:
Title: "I will build a professional appointment booking website for your business"

Description:
✅ Customer booking form with real-time slot availability
✅ Admin dashboard to manage all bookings  
✅ Email confirmation sent to customers automatically
✅ Password-protected admin login
✅ Mobile responsive — works on phone & desktop
✅ Deployed on your domain
✅ Full source code included
✅ 1 week free support after delivery

Price: ₹8,000 (Basic) | ₹15,000 (Standard) | ₹25,000 (Premium)

Tags: appointment booking, clinic website, salon booking, react nodejs, web app

### Create Freelancer.com Profile:
Same description above. Also bid on projects that say:
- "booking system"
- "appointment website"
- "clinic management"
- "salon software"

---

## 🧲 HOW TO GET FIRST CLIENT FAST

1. Visit local clinics, salons, gyms, parlours
2. Show the live demo on your phone
3. Say: "I can set this up for your business in 3 days for ₹10,000"
4. Post in local WhatsApp business groups
5. Post Instagram reel of the app with caption:
   "Appointment booking website for your business — DM me 🏥"

---

## 📁 FILE STRUCTURE

```
appointease/
├── backend/
│   ├── server.js          ← Main server
│   ├── package.json       ← Dependencies
│   ├── .env.example       ← Copy this to .env
│   ├── models/
│   │   └── Booking.js     ← Database model
│   ├── routes/
│   │   ├── bookings.js    ← Booking API
│   │   └── auth.js        ← Admin login API
│   ├── middleware/
│   │   └── auth.js        ← Token protection
│   └── utils/
│       └── email.js       ← Email sender
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js        ← Entry point
        ├── App.js          ← Main app
        ├── App.css         ← All styles
        ├── api.js          ← API URL config
        └── components/
            ├── BookingForm.jsx  ← Customer form
            ├── AdminPanel.jsx   ← Admin dashboard
            └── AdminLogin.jsx   ← Admin login
```

---

## ❓ COMMON PROBLEMS

**"Cannot connect to server"**
→ Make sure backend is running (npm run dev in backend folder)

**"MongoDB Error"**
→ Check your MONGO_URI in .env — make sure username/password are correct

**"Email not sending"**
→ Make sure you used Gmail App Password (not your regular Gmail password)

**Slots not showing**
→ Make sure you selected a date first, then slots appear

---

Built with ❤️ using React + Node.js + MongoDB
