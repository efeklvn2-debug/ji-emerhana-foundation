cd "c:\Users\USER\Desktop\KiloProjects\JI Emerhana Foundation Website"
git init
git add .
git commit -m "Initial commit"# Deployment Guide - J.I. Emerhana Foundation Website

## View on Your Phone (Local Network)

### Step 1: Find Your Computer's IP Address
1. Press `Win + R`, type `cmd`, press Enter
2. Type: `ipconfig`
3. Look for "IPv4 Address" (e.g., `192.168.1.100` or `10.0.0.100`)

### Step 2: Access from Phone
1. Make sure your phone is on the same WiFi network as your computer
2. Open browser on your phone
3. Type: `http://YOUR_IP:3000` (replace YOUR_IP with the address from Step 1)
4. Example: `http://192.168.1.100:3000`

---

## Share with Client (Public Link)

### Option 1: Deploy to Vercel (Recommended - Free & Fast)

**Prerequisites:**
- Git installed on your computer
- GitHub/GitLab/BitBucket account

**Steps:**

1. **Initialize Git Repository** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create a Repository on GitHub:**
   - Go to github.com and log in
   - Click "+" (top right) → "New repository"
   - Name: `ji-emerhana-foundation`
   - Choose "Public" (or Private if you prefer)
   - DO NOT initialize with README, .gitignore, or license
   - Click "Create repository"

3. **Connect and Push:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/ji-emerhana-foundation.git
   git branch -M main
   git push -u origin main
   ```
   (Replace YOUR_USERNAME with your GitHub username)

4. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign up/sign in
   - Click "Import Project"
   - Choose "Import Git Repository"
   - Select your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"
   - Wait ~2 minutes for deployment
   - You'll get a URL like: `ji-emerhana-foundation.vercel.app`

5. **Share the Link:**
   - Copy the Vercel URL
   - Send to your client
   - The site will auto-update when you push new code

---

### Option 2: Quick Temporary Public Link (ngrok)

Use this for quick client previews without deploying.

**Steps:**

1. **Install ngrok:**
   ```bash
   npm install -g ngrok
   ```

2. **Start your production server:**
   ```bash
   npm start
   ```
   (Make sure it's running on port 3000)

3. **Create tunnel:**
   Open a new terminal and run:
   ```bash
   ngrok http 3000
   ```

4. **Get your public URL:**
   ngrok will show something like:
   ```
   Forwarding   https://abc123.ngrok.io -> http://localhost:3000
   ```
   Copy the `https://abc123.ngrok.io` link

5. **Share with client:**
   - Send the ngrok URL
   - Note: ngrok links change each time you run it
   - Free version has limitations but works for previews

---

### Option 3: Use localhost.run (SSH Tunnel - No Install)

Quick one-liner for temporary public access.

**Steps:**

1. **Start your production server:**
   ```bash
   npm start
   ```

2. **Create tunnel:**
   Open new terminal and run:
   ```bash
   ssh -R 80:localhost:3000 localhost.run
   ```

3. **Get your URL:**
   It will output something like:
   ```
   Forwarding HTTP traffic from https://your-subdomain.lhr.life
   ```
   Copy that URL and share it.

---

## Recommended Workflow

1. **For Development & Testing:**
   - Use `npm run dev` for hot reloading
   - View at `http://localhost:3000`

2. **For Client Preview (Temporary):**
   - Use ngrok or localhost.run for quick shareable link
   - No git/GitHub needed

3. **For Production/Launch:**
   - Deploy to Vercel (free, automatic SSL, CDN)
   - Push to GitHub → Vercel auto-deploys
   - Get permanent professional URL

---

## Notes

- **Local server** (`npm start` or `npm run dev`) only accessible on your network
- **Vercel** gives you a permanent, professional URL with automatic HTTPS
- **ngrok/localhost.run** are temporary solutions for quick previews
- All images and assets are included in the build and will deploy automatically

---

## Need Help?

- Check README.md for project structure and customization
- All content is in the `/components` and `/app` folders
- Update bank details in `app/donate/page.tsx` before deploying
