# Adding Your Own Romantic Music

## ⚠️ Important: YouTube URLs Don't Work!

**YouTube URLs cannot be used directly in HTML audio elements.** The `<audio>` tag requires a direct link to an audio file (.mp3, .wav, .ogg), not a YouTube video page.

## How to Add Music (3 Easy Steps)

### Step 1: Download an MP3 File

**Option A - Download from YouTube:**
1. Go to a YouTube to MP3 converter like: https://ytmp3.nu/ or https://yt1s.com/
2. Paste your YouTube URL: `https://www.youtube.com/watch?v=YvOiHxHbJT8`
3. Download the MP3 file

**Option B - Use Free Music Sites:**
- **Bensound**: https://www.bensound.com/royalty-free-music (romantic piano tracks)
- **Free Music Archive**: https://freemusicarchive.org/search?quicksearch=romantic
- **Incompetech**: https://incompetech.com/music/royalty-free/music.html

### Step 2: Save the MP3 File

Save your downloaded MP3 file in the `valentines` folder with a simple name like:
- `romantic-music.mp3`
- `love-song.mp3`
- Or any name you prefer (no spaces!)

### Step 3: Update the Filename (if needed)

The code is already set to use `romantic-music.mp3`. If you named your file something different, update this line in both `index.html` and `yes_page.html`:

```html
<source src="romantic-music.mp3" type="audio/mpeg">
```

Change `romantic-music.mp3` to match your filename.

## Option 2: Free Romantic Music Sources

Download free romantic music from:
- **Free Music Archive**: https://freemusicarchive.org/search?quicksearch=romantic%20piano
- **Incompetech**: https://incompetech.com/music/royalty-free/music.html (filter by "Romantic")
- **Bensound**: https://www.bensound.com/royalty-free-music/track/love (free with attribution)

## Current Setup

The music will:
✅ Start playing immediately when the page loads
✅ Loop continuously
✅ Have a volume control button in the top-right corner
✅ Continue playing on the "Yes" page

## Troubleshooting

If music doesn't play:
1. Check browser console (F12) for errors
2. Make sure the MP3 file is in the correct folder
3. Try a different browser (Chrome, Firefox, Edge)
4. Check that your browser allows autoplay (some browsers block it)
