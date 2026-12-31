# 🎙️ Vocalify – Multilingual Text-to-Speech Application

<p align="center">
  <strong>Transform your words into natural-sounding speech.</strong>
</p>

<p align="center">
  A web-based multilingual Text-to-Speech application that converts written text into spoken audio with selectable languages and voices.
</p>

<p align="center">
  <a href="https://vocalify-sigma.vercel.app/">Live Demo</a> •
  <a href="https://github.com/kakaloorsanjaykrishna-cmd/Vocalify">GitHub Repository</a> •
  <a href="https://vocalify-backend-m1jm.onrender.com/api/health">Backend API</a>
</p>

---

## 📌 Project Overview

**Vocalify** is a multilingual Text-to-Speech (TTS) web application designed to convert user-provided text into natural-sounding spoken audio.

Users can enter or paste text, select a language and voice, generate speech, listen to the resulting audio, adjust playback speed, and download the generated audio in MP3 format.

The application follows a full-stack architecture with a React frontend and a Node.js/Express backend integrated with the Edge TTS service.

## ✨ Features

### Text Management
- Enter or paste text for speech conversion.
- Real-time character and word count.
- Maximum text length of 500 characters.
- Clear text functionality.

### Language and Voice Selection
- Dynamically retrieve available languages from the backend.
- Select voices based on the chosen language.
- Display available voice information, including gender.

### Speech Generation
- Convert text into spoken audio.
- Generate MP3 audio through the backend.
- Display generation success and error messages.
- Handle invalid input and API failures.

### Audio Playback
- Built-in audio player.
- Play and pause controls.
- Audio seeking and volume control.
- Adjustable playback speed:
  - 0.75x
  - 1x
  - 1.25x
  - 1.5x
  - 2x

### Download
- Download generated speech as an MP3 file.

### User Interface
- Modern dark-themed interface.
- Responsive layout.
- Gradient-based visual elements.
- Interactive controls and feedback.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Build Tool | Vite |
| Styling | CSS3 |
| Backend | Node.js, Express.js |
| TTS Integration | `@andresaya/edge-tts` |
| Audio Format | MP3 |
| API Communication | Fetch API |
| Security | Helmet, CORS, Express Rate Limit |
| Deployment – Frontend | Vercel |
| Deployment – Backend | Render |
| Version Control | Git and GitHub |

---

## 🏗️ System Architecture

```text
                 USER
                   |
                   v
          REACT FRONTEND
             (Vercel)
                   |
                   |
          Fetch API Requests
                   |
                   v
          EXPRESS BACKEND
              (Render)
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
            MP3 Audio Buffer
                   |
                   v
          REACT AUDIO PLAYER
                   |
             +-----+-----+
             |           |
             v           v
           PLAY       DOWNLOAD
```

### Application Workflow

1. The user enters text in the Vocalify interface.
2. The user selects a language and available voice.
3. The frontend retrieves language and voice information from the backend.
4. The user requests speech generation.
5. The backend validates the submitted text, language, and voice.
6. The backend communicates with the TTS service.
7. Generated MP3 audio is returned to the frontend.
8. The frontend creates an audio object URL and displays the audio player.
9. The user can play, control, and download the generated speech.

---

## 📂 Project Structure

```text
Vocalify/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── AudioPlayer.jsx
│   │   │   ├── GenerateButton.jsx
│   │   │   ├── LanguageSelector.jsx
│   │   │   ├── SpeechSettings.jsx
│   │   │   ├── TextInput.jsx
│   │   │   └── VoiceSelector.jsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useSpeech.js
│   │   │
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   │
│   │   ├── services/
│   │   │   └── ttsApi.js
│   │   │
│   │   ├── styles/
│   │   │   └── global.css
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── voices.js
│   │
│   ├── controllers/
│   │   ├── ttsController.js
│   │   └── voiceController.js
│   │
│   ├── middleware/
│   │   └── errorMiddleware.js
│   │
│   ├── routes/
│   │   ├── ttsRoutes.js
│   │   └── voiceRoutes.js
│   │
│   ├── services/
│   │   └── ttsService.js
│   │
│   ├── utils/
│   │   └── validators.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/kakaloorsanjaykrishna-cmd/Vocalify.git
```

Navigate into the project directory:

```bash
cd Vocalify
```

### 2. Backend Setup

Navigate to the backend directory:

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

The backend will run at:

```text
http://localhost:5000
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

The frontend will run at:

```text
http://localhost:5173
```

### 4. Production Build

To create a production build of the frontend:

```bash
npm run build
```

The generated production files will be available in:

```text
client/dist/
```

---

## 🔗 API Documentation

**Base URL – Production**

```text
https://vocalify-backend-m1jm.onrender.com
```

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | Backend health check |
| GET | `/api/voices` | Retrieve available voices |
| GET | `/api/voices/languages` | Retrieve available languages |
| GET | `/api/voices/:language` | Retrieve voices for a language |
| POST | `/api/tts` | Generate speech audio |

### 1. Health Check

**Request**

```http
GET /api/health
```

Checks whether the backend is running.

### 2. Get Available Languages

**Request**

```http
GET /api/voices/languages
```

Returns the languages supported by the available TTS voices.

### 3. Get Available Voices

**Request**

```http
GET /api/voices
```

Returns the available voice information.

### 4. Get Voices by Language

**Request**

```http
GET /api/voices/en-US
```

Returns voices available for the selected language.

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

Use a voice ID returned by the voices API; the example above illustrates the expected format.

**Successful Response**

The endpoint returns binary MP3 audio with the following response headers:

```http
Content-Type: audio/mpeg
Content-Disposition: attachment; filename="vocalify-....mp3"
```

The frontend receives the response as a Blob and uses it for audio playback and downloading.

**Possible Error Responses**

| Status | Description |
|---|---|
| 400 | Invalid input or missing required fields |
| 404 | Requested voice or endpoint not found |
| 415 | Unsupported request content type |
| 429 | Too many requests |
| 500 | Internal server error |
| 503 | TTS service unavailable |

---

## 🔒 Security and Validation

Vocalify implements backend protections including:

- Input validation for text, language, and voice.
- Maximum text length restriction.
- JSON request body size limit.
- CORS configuration.
- Helmet security headers.
- API rate limiting.
- Centralized error handling.
- Environment variables for deployment configuration.
- Separation of frontend and backend services.

**Note:** The application does not require a database for its current core functionality.

---

## 🌐 Live Deployment

The application is deployed using separate frontend and backend hosting services.

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://vocalify-sigma.vercel.app/ |
| Backend | Render | https://vocalify-backend-m1jm.onrender.com/ |
| Health API | Render | https://vocalify-backend-m1jm.onrender.com/api/health |
| Source Code | GitHub | https://github.com/kakaloorsanjaykrishna-cmd/Vocalify |

**Live Application:** https://vocalify-sigma.vercel.app/

---

## 🧪 Testing

The following application functions have been tested during development:

- Frontend production build.
- Backend health endpoint.
- Available languages endpoint.
- Available voices endpoint.
- Language-based voice selection.
- Speech generation.
- MP3 audio playback.
- MP3 download.
- Production frontend-to-backend integration.

The application has been tested with multiple language and voice selections during development.

---

## 📸 Screenshots

Add your actual application screenshots to a folder named:

```text
docs/screenshots/
```

Recommended screenshots:

1. `home-page.png` – Main application interface.
2. `language-selection.png` – Language and voice selection.
3. `generated-audio.png` – Successful speech generation and audio player.
4. `download-audio.png` – MP3 download interface.

You can embed them in this README using:

```markdown
![Vocalify Home Page](docs/screenshots/home-page.png)

![Generated Audio](docs/screenshots/generated-audio.png)
```

---

## 🚀 Future Improvements

Potential enhancements for future versions include:

- More advanced speech customization.
- Additional audio output formats.
- Text-to-speech history.
- Favorite voice management.
- User authentication.
- Speech generation history and saved audio.
- Additional accessibility features.

---

## 🎯 Project Objectives

The primary objectives of Vocalify are:

- To develop a functional multilingual Text-to-Speech web application.
- To integrate a frontend with a backend TTS service.
- To implement dynamic language and voice selection.
- To generate and deliver downloadable audio.
- To demonstrate full-stack development and production deployment.

---

## 👨‍💻 Author

**Sanjay Krishna**

B.Tech – Computer Science and Engineering

GitHub: [@kakaloorsanjaykrishna-cmd](https://github.com/kakaloorsanjaykrishna-cmd)

Project: [Vocalify](https://github.com/kakaloorsanjaykrishna-cmd/Vocalify)

---

## 📄 License and Third-Party Software

Vocalify currently uses the `@andresaya/edge-tts` package for its TTS integration. This is an unofficial Edge TTS client, not an official Microsoft Azure Speech SDK.

Review the package's GPL-3.0 license and the applicable third-party service terms before redistributing the application.

A project-level license has not been specified in this repository.

---

<p align="center">
  <strong>Vocalify – Transform Your Words Into Voice.</strong>
</p>

<p align="center">
  Built with ❤️ using React, Node.js, and Express.
</p>
