# Environment Variables Setup

## ⚡ Quick Answer: NOT REQUIRED!

**The app works perfectly without any `.env` file!** ✅

It uses DummyJSON API by default and all features work out of the box.

---

## 📝 If You Want to Create .env File

### Option 1: Use Default Settings (Recommended)

Create `.env` in project root:

```env
VITE_API_BASE_URL=https://dummyjson.com
```

That's it! No Firebase needed.

### Option 2: Add Firebase (Optional - For Bonus Points)

Create `.env` with Firebase credentials:

```env
# API
VITE_API_BASE_URL=https://dummyjson.com

# Firebase (Optional)
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

## 🔥 Firebase Setup (Optional)

Only do this if you want bonus points (+5%):

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project"
3. Follow the setup wizard

### Step 2: Enable Email/Password Auth
1. In Firebase Console, go to Authentication
2. Click "Get started"
3. Click "Email/Password" under Sign-in method
4. Enable it

### Step 3: Get Your Config
1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click web icon (</>)
4. Copy the config values

### Step 4: Add to .env
Create `.env` file and paste your config:

```env
VITE_API_BASE_URL=https://dummyjson.com
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=my-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=my-project
VITE_FIREBASE_STORAGE_BUCKET=my-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### Step 5: Restart Dev Server
```bash
# Stop the server (Ctrl+C)
# Start again
npm run dev
```

---

## ⚠️ Important Notes

1. **Never commit .env to Git**
   - It's already in `.gitignore`
   - Use `.env.example` for reference

2. **App works without .env**
   - Uses DummyJSON API automatically
   - Firebase is optional bonus

3. **For deployment**
   - Add env vars in Vercel/Netlify dashboard
   - Don't include them in the code

---

## 🧪 Test It Works

### Without Firebase (Default)
```bash
# No .env needed
npm run dev

# Login with:
# Email: emilys@example.com
# Password: emilyspass
```

### With Firebase
```bash
# Create .env with Firebase config
npm run dev

# Create account in Firebase Console
# Or use test account you created
```

---

## ❓ FAQ

**Q: Do I need to create .env file?**  
A: No! App works without it.

**Q: Will I lose points without Firebase?**  
A: No! All required features work with DummyJSON.

**Q: Is Firebase setup worth it?**  
A: Only if you want bonus points (+5%) and have 10-15 minutes.

**Q: Can I deploy without .env?**  
A: Yes! Just add `VITE_API_BASE_URL=https://dummyjson.com` in hosting platform.

---

## 🚀 Recommended Approach

### For Quick Testing
```bash
# Don't create .env
npm install
npm run dev
# Just use it!
```

### For Production/Bonus
```bash
# Create .env with Firebase
# Follow steps above
# Takes 10-15 minutes
```

---

**Bottom line: .env is optional. Start without it!** ✅

