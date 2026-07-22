# 🎵 Spotify Clone Pro - Complete Guide

**A fully functional Spotify clone with authentication, real audio, playlists, lyrics, and Spotify API integration!**

---

## ✨ Features Included

✅ **User Authentication** - Register & Login with local storage  
✅ **Real Audio Playback** - Play actual MP3 files  
✅ **Create Playlists** - Make custom playlists  
✅ **Liked Songs** - Save favorite tracks  
✅ **Search** - Find songs by title or artist  
✅ **Lyrics Display** - View song lyrics  
✅ **Spotify API Ready** - Connect to Spotify  
✅ **Dark/Light Theme** - Toggle theme  
✅ **Repeat & Shuffle** - Full playback controls  
✅ **Responsive Design** - Mobile, tablet, desktop  
✅ **Minimal Code** - Only ~900 lines!

---

## 🚀 Quick Start - Run in VS Code

### Step 1: Install Live Server Extension
1. Open **VS Code**
2. Press `Ctrl+Shift+X` (Windows) or `Cmd+Shift+X` (Mac)
3. Search for **"Live Server"** by Ritwick Dey
4. Click **Install**
5. Reload VS Code

### Step 2: Download Files
1. Go to: https://github.com/ajjumullangi/spotify-clone
2. Click **Code** → **Download ZIP**
3. Extract the zip file

### Step 3: Open in VS Code
1. Open VS Code
2. File → Open Folder
3. Select the spotify-clone folder

### Step 4: Run the Application
**Option A - Easy Way:**
1. Right-click on `index.html`
2. Select **"Open with Live Server"**
3. Browser opens automatically

**Option B - Using Go Live Button:**
1. Open the folder in VS Code
2. Click **"Go Live"** button in bottom-right corner
3. Browser opens at `http://localhost:5500`

### Step 5: Login
- **Test Account:**
  - Email: `test@example.com`
  - Password: `test123`
- **Or Register:** Create a new account

---

## 📋 Test Credentials

```
Email: test@example.com
Password: test123
```

Or register your own account!

---

## 🎮 How to Use the App

### 🏠 Home Page
- Click logo or "Home" to see all available songs
- Click any song card to play

### 🔍 Search
- Type in search bar at top
- Results update instantly
- Click song to play

### ❤️ Liked Songs
- Click heart icon in player to like
- View all liked songs in sidebar

### 📝 Create Playlist
1. Click **+** button next to "Playlists" in sidebar
2. Enter playlist name & description
3. Click **Create**
4. View your playlists in sidebar

### 🎵 Play Music
1. Click any song from home, search, or playlist
2. Use player controls:
   - ▶️ Play/Pause
   - ⏮️ Previous track
   - ⏭️ Next track
   - 🔁 Repeat (off → all songs → one song)
   - 🔀 Shuffle (random order)

### 📝 View Lyrics
1. Click **CC** icon in player
2. Lyrics popup appears

### 🌙 Change Theme
- Click moon icon in header
- Toggle between dark/light mode

---

## 🔗 Spotify API Setup (Optional)

### Get Your Client ID

1. **Go to:** https://developer.spotify.com/dashboard
2. **Login** with your Spotify account (create if needed)
3. **Click:** "Create an App"
4. **Accept terms** and click **Create**
5. **Copy:** Your Client ID
6. **Get Redirect URI:**
   - For Local Dev: `http://localhost:5500`

### Add to Your Code

In `app.js`, find:
```javascript
const SPOTIFY_CONFIG = {
    clientId: 'YOUR_SPOTIFY_CLIENT_ID',  // ← Paste here
    redirectUri: 'http://localhost:5500',
```

Replace `YOUR_SPOTIFY_CLIENT_ID` with your actual Client ID.

### Add Redirect URI to Spotify Dashboard

1. Go to your app settings
2. Find "Redirect URIs"
3. Add: `http://localhost:5500`
4. Save

Now you can click "Connect Spotify" button!

---

## 📁 Project Structure

```
spotify-clone/
├── index.html      (220 lines - HTML UI)
├── style.css       (400 lines - All styling)
├── app.js          (280 lines - Complete app logic)
└── README.md       (This file)
```

**Total: ~900 lines of code!**

---

## 🎵 10 Built-in Songs

1. Blinding Lights - The Weeknd
2. Shape of You - Ed Sheeran
3. Heat Waves - Glass Animals
4. Anti-Hero - Taylor Swift
5. Levitating - Dua Lipa
6. Watermelon Sugar - Harry Styles
7. bad guy - Billie Eilish
8. Good as Hell - Lizzo
9. Bohemian Rhapsody - Queen
10. Imagine - John Lennon

---

## 💾 Data Storage

All data saved locally in your browser:
- **LocalStorage** - User accounts persist
- **SessionStorage** - Current session
- **Clears on logout** - Privacy protected

---

## 🎨 Customize the App

### Add More Songs
Edit `musicDB.tracks` in `app.js`:

```javascript
{ 
    id: 11,
    title: 'Your Song',
    artist: 'Artist Name',
    duration: 180,
    cover: 'image-url',
    url: 'audio-url',
    lyrics: 'Your lyrics here...'
}
```

### Change Color Scheme
Edit `:root` in `style.css`:

```css
:root {
    --primary: #1DB954;    /* Green accent */
    --dark: #191414;       /* Dark bg */
    --light: #282828;      /* Light bg */
    --text: #fff;          /* Text color */
    --gray: #B3B3B3;       /* Gray text */
}
```

---

## ⚠️ Important Notes

1. **Audio Files** - Currently uses demo audio
2. **Replace URLs** - Add your own MP3 file URLs
3. **No Backend** - Runs 100% in browser
4. **Free to Use** - No API keys needed for basic use
5. **Spotify Optional** - Works without Spotify integration

---

## 🐛 Troubleshooting

### Live Server won't start?
- Uninstall and reinstall Live Server
- Restart VS Code
- Make sure no other app uses port 5500

### No audio playing?
- Check browser console: Press `F12`
- Verify URL is accessible
- Try different browser

### Can't login?
- First, register a new account
- Or use test account: `test@example.com` / `test123`

### Search not working?
- Type slowly
- Check spelling
- Try partial song names

### Spotify API not connecting?
- Verify Client ID is correct
- Check Redirect URI in dashboard
- Make sure you're on `http://localhost:5500`

---

## 🚀 Deploy to Production

### Deploy to GitHub Pages
1. Push to GitHub
2. Go to Settings → Pages
3. Select main branch
4. Update Redirect URI in Spotify Dashboard

### Deploy to Netlify
1. Drag & drop folder to netlify.com
2. Get your live URL
3. Update Redirect URI in Spotify Dashboard

---

## 📱 Mobile Support

✅ Fully responsive  
✅ Touch-friendly  
✅ Works on phones & tablets  

---

## ✅ Checklist Before Using

- [ ] Install Live Server
- [ ] Download all 3 files (HTML, CSS, JS)
- [ ] Files in same folder
- [ ] Open with Live Server
- [ ] Login/Register
- [ ] Play a song!

---

## 🎊 You're All Set!

Your Spotify clone is ready to use!

**Questions?** Open browser console (F12) to see errors.

**Enjoy your music! 🎧🎵**

---

## 📄 License

Free to use & modify for personal/educational projects.

---

## 🤝 Need Help?

1. Check troubleshooting above
2. Look at browser console (F12)
3. Verify files are in same folder
4. Try refreshing page
5. Restart Live Server

**Happy listening! 🎶**