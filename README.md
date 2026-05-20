# वॉइस टू कृतिदेव — Voice to Krutidev

Live voice transcription with real-time Unicode → Krutidev conversion.  
Built for government offices, police stations, and Marathi/Hindi legal documentation.

---

## Features

- 🎙 **Live speech recognition** via browser Web Speech API — zero audio upload to server
- ⚡ **Real-time Krutidev conversion** in JavaScript (instant, no server round-trip)
- 📱 **Works on** Android Chrome, iPhone Safari (14.5+), Desktop Chrome
- 📥 **Downloads** as TXT or DOCX (Kruti Dev 010 font embedded)
- 🌐 **Languages:** Hindi (hi-IN) and Marathi (mr-IN)
- 🚀 **Deployable on Render** — no ffmpeg, no heavy dependencies

---

## Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Frontend   | HTML5, CSS3, Vanilla JS      |
| Speech     | Web Speech API (browser)     |
| Backend    | Flask 3.x                   |
| Downloads  | python-docx                 |
| Deployment | Render (gunicorn)           |

---

## Local Development

### Prerequisites
- Python 3.10+

### Setup

```bash
git clone <your-repo>
cd voice-krutidev

python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

pip install -r requirements.txt

python app.py
```

Open `http://localhost:5000`

---

## Render Deployment

1. Push project to a GitHub repository
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
   - **Python version:** via `runtime.txt` (already included)
5. Deploy

> No ffmpeg, no system packages needed. Pure Python + browser Speech API.

---

## Browser Compatibility

| Browser                | Speech Recognition |
|------------------------|--------------------|
| Chrome (Android)       | ✅ Full support     |
| Chrome (Desktop)       | ✅ Full support     |
| Safari (iOS 14.5+)     | ✅ Supported        |
| Firefox                | ❌ Not supported    |
| Samsung Internet       | ✅ Mostly works     |

---

## Project Structure

```
voice-krutidev/
├── app.py               Flask app (download endpoints only)
├── requirements.txt
├── runtime.txt          Python 3.10
├── README.md
├── static/
│   ├── app.js           Speech recognition + Krutidev converter
│   └── style.css        Responsive UI
└── templates/
    └── index.html       Main page
```

---

## Architecture Notes

- **No audio is ever sent to the server.** Speech recognition happens entirely in the browser using `window.SpeechRecognition` / `window.webkitSpeechRecognition`.
- The Flask backend is a thin layer that only handles `/download/txt` and `/download/docx` POST endpoints.
- Krutidev conversion is a pure JavaScript function — runs in <1ms client-side.
- `rec.continuous = true` + auto-restart on `onend` ensures uninterrupted dictation like WhatsApp voice typing.

---

## Limitations

- Uploaded audio files (MP3/WAV) **cannot be transcribed** through the browser Web Speech API — it only processes live microphone input.
- Speech recognition requires an internet connection (Google's speech service is called by the browser).
- Firefox does not support the Web Speech API.
