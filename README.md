# 🎙️ Vocalify – Multilingual Text-to-Speech Application

<p align="center">
  <strong>Transform Your Words Into Natural-Sounding Speech.</strong>
</p>

<p align="center">
  A full-stack multilingual Text-to-Speech web application that converts written text into spoken audio with selectable languages and voices.
</p>

<p align="center">
  <a href="https://vocalify-sigma.vercel.app/">🌐 Live Demo</a> •
  <a href="https://github.com/kakaloorsanjaykrishna-cmd/Vocalify">💻 GitHub Repository</a> •
  <a href="https://vocalify-backend-m1jm.onrender.com/api/health">⚙️ Backend API</a>
</p>

---

## 📌 Project Overview

Vocalify is a web-based multilingual Text-to-Speech (TTS) application designed to convert user-provided text into natural-sounding spoken audio.

Users can enter or paste text, select their preferred language and voice, generate speech, listen to the resulting audio, adjust playback speed, and download the generated speech in MP3 format.

The application follows a full-stack architecture using React.js for the frontend and Node.js with Express.js for the backend, integrated with the Edge TTS service.

## ✨ Features

### 1. Text Management
- Enter or paste text for speech conversion.
- Real-time character and word count.
- Maximum input length of 500 characters.
- Clear text functionality.

### 2. Language and Voice Selection
- Dynamically retrieve available languages.
- Select voices based on the chosen language.
- Display available voice names and gender information.
- Support multiple language locales provided by the TTS service.

### 3. Speech Generation
- Convert written text into spoken audio.
- Generate MP3 audio through the backend.
- Display generation status and error messages.
- Validate text, language and voice inputs.

### 4. Audio Playback
- Built-in audio player.
- Play and pause controls.
- Audio seeking and volume adjustment.
- Adjustable playback speed:
  - 0.75x
  - 1x
  - 1.25x
  - 1.5x
  - 2x

### 5. Audio Download
- Download generated speech in MP3 format.

### 6. User Interface
- Modern dark-themed interface.
- Responsive layout.
- Gradient-based visual design.
- Interactive controls and feedback.

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Programming Language | JavaScript |
| Build Tool | Vite |
| Styling | HTML5, CSS3 |
| Backend | Node.js |
| Backend Framework | Express.js |
| Text-to-Speech | `@andresaya/edge-tts` |
| API Communication | Fetch API |
| Audio Format | MP3 |
| Security | Helmet, CORS, Express Rate Limit |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git and GitHub |

---

## 🏗️ System Architecture

```text
                 USER
                   |
                   v
            REACT FRONTEND
                VERCEL
                   |
                   v
               FETCH API
                   |
                   v
           NODE.JS + EXPRESS
                RENDER
                   |
          +--------+--------+
          |        |        |
          v        v        v
       Request   Voice    Error
      Validation Service Handling
                   |
                   v
               EDGE TTS
                   |
                   v
             MP3 AUDIO
                   |
                   v
            REACT FRONTEND
                   |
             +-----+-----+
             |           |
             v           v
          PLAYBACK    DOWNLOAD
```

### Application Workflow

<img width="1917" height="912" alt="image" src="https://github.com/user-attachments/assets/becd03d1-3063-4e6b-81d3-cfec0552888e" />

<img width="1201" height="830" alt="image" src="https://github.com/user-attachments/assets/839cc816-974f-4f45-b602-743d22887e8c" />



1. The user enters text into the Vocalify interface.
2. The user selects a language and voice.
3. The frontend requests available languages and voices from the backend.
4. The user clicks Generate Speech.
5. The backend validates the request.
6. The backend communicates with the TTS service.
7. The generated MP3 audio is returned to the frontend.
8. The frontend creates an audio object URL.
9. The user can play, control and download the generated audio.

---

## 📂 Project Structure

```text
Vocalify/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AudioPlayer.jsx
│   │   │   ├── GenerateButton.jsx
│   │   │   ├── LanguageSelector.jsx
│   │   │   ├── SpeechSettings.jsx
│   │   │   ├── TextInput.jsx
│   │   │   └── VoiceSelector.jsx
│   │   ├── hooks/
│   │   │   └── useSpeech.js
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── ttsApi.js
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── voices.js
│   ├── controllers/
│   │   ├── ttsController.js
│   │   └── voiceController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── routes/
│   │   ├── ttsRoutes.js
│   │   └── voiceRoutes.js
│   ├── services/
│   │   └── ttsService.js
│   ├── utils/
│   │   └── validators.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── docs/
│   └── screenshots/
│       ├── vocalify-home-and-settings.webp
│       └── vocalify-generated-audio.webp
│
├── .gitignore
└── README.md
```

---

## 📸 Application Screenshots

### 1. Main Interface and Language Selection

The main interface allows users to enter text, view character and word counts, select a language and choose an available voice.

![Vocalify Main Interface](docs/screenshots/vocalify-home-and-settings.webp)

### 2. Generated Audio and Playback

After successful speech generation, Vocalify displays the audio player with playback controls, playback speed selection and MP3 download functionality.

![Vocalify Generated Audio](docs/screenshots/vocalify-generated-audio.webp)

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following tools:

- Node.js
- npm
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/kakaloorsanjaykrishna-cmd/Vocalify.git
```

Navigate into the project:

```bash
cd Vocalify
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MAX_TEXT_LENGTH=500
```

Start the backend:

```bash
npm start
```

Backend URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 4. Production Build

Generate an optimized frontend production build:

```bash
npm run build
```

The production files will be generated inside:

```text
client/dist/
```

---

## 🔗 API Documentation

### Production Backend URL

```text
https://vocalify-backend-m1jm.onrender.com
```

### Available API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | Check backend health |
| GET | `/api/voices` | Retrieve available voices |
| GET | `/api/voices/languages` | Retrieve available languages |
| GET | `/api/voices/:language` | Retrieve voices by language |
| POST | `/api/tts` | Generate speech audio |

### 1. Health Check

**Request**

```http
GET /api/health
```

Checks whether the Vocalify backend is running.

### 2. Retrieve Available Languages

**Request**

```http
GET /api/voices/languages
```

Returns the languages available through the TTS voice service.

### 3. Retrieve All Available Voices

**Request**

```http
GET /api/voices
```

Returns the available voice information.

### 4. Retrieve Voices by Language

**Request**

```http
GET /api/voices/en-US
```

Returns voices available for the specified language locale.

### 5. Generate Speech

**Request**

```http
POST /api/tts
Content-Type: application/json
```

**Request Body**

```json
{
  "text": "Welcome to Vocalify!",
  "language": "en-US",
  "voice": "en-US-AvaNeural"
}
```

Use an actual voice ID returned by the voices endpoint.

**Successful Response**

The backend returns binary MP3 audio with these response headers:

```http
Content-Type: audio/mpeg
Content-Disposition: attachment; filename="vocalify-....mp3"
```

The frontend receives the audio as a Blob and uses it for playback and downloading.

### Error Handling

| HTTP Status | Description |
|---|---|
| 400 | Invalid request or missing input |
| 404 | Requested endpoint or voice not found |
| 415 | Unsupported content type |
| 429 | Too many requests |
| 500 | Internal server error |
| 503 | TTS service unavailable |

---

## 🔒 Security and Validation

Vocalify includes backend security and validation measures:

- Input validation for text, language and voice.
- Maximum text length restriction.
- JSON request body size limit.
- CORS configuration.
- Helmet security headers.
- API rate limiting.
- Centralized error handling.
- Environment variables for deployment configuration.
- Separation of frontend and backend services.

**Database:** A database is not required for the current application functionality.

---

## 🌐 Live Deployment

Vocalify is deployed using separate frontend and backend hosting platforms.

| Component | Platform | Deployment URL |
|---|---|---|
| Frontend | Vercel | [Open Website](https://vocalify-sigma.vercel.app/) |
| Backend | Render | [Open Backend](https://vocalify-backend-m1jm.onrender.com/) |
| Health API | Render | [Check API](https://vocalify-backend-m1jm.onrender.com/api/health) |
| Source Code | GitHub | [View Repository](https://github.com/kakaloorsanjaykrishna-cmd/Vocalify) |

### Live Application

**https://vocalify-sigma.vercel.app/**

---

## 🧪 Testing

The following functionality has been tested during development:

- Frontend production build.
- Backend health endpoint.
- Available languages endpoint.
- Available voices endpoint.
- Language-based voice selection.
- Text-to-speech generation.
- MP3 audio playback.
- MP3 download.
- Frontend-to-backend production integration.

---

## 🚀 Future Enhancements

Potential improvements for future versions:

- Additional speech customization options.
- More audio output formats.
- Speech generation history.
- Favorite voice management.
- User authentication.
- Saved audio management.
- Additional accessibility features.

---

## 🎯 Project Objectives

- Develop a functional multilingual Text-to-Speech web application.
- Integrate a React frontend with a Node.js backend.
- Implement dynamic language and voice selection.
- Generate and deliver downloadable MP3 audio.
- Demonstrate full-stack development and cloud deployment.

---

## 👨‍💻 Author

**Sanjay Krishna**

B.Tech – Computer Science and Engineering

GitHub: [@kakaloorsanjaykrishna-cmd](https://github.com/kakaloorsanjaykrishna-cmd)

Project Repository: [Vocalify](https://github.com/kakaloorsanjaykrishna-cmd/Vocalify)

---

## 📄 Third-Party Software and License

Vocalify uses the `@andresaya/edge-tts` package for its Text-to-Speech integration. It is an unofficial Edge TTS client and is not the official Microsoft Azure Speech SDK.

Review the package's GPL-3.0 license and applicable third-party service terms before redistributing the application.

A project-level license has not been specified.

---

<p align="center">
  <strong>🎙️ Vocalify – Transform Your Words Into Voice.</strong>
</p>

<p align="center">
  Built with ❤️ using React, Node.js and Express.js.
</p>
