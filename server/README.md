# Portfolio Chatbot - Backend

A lightweight AI-powered chatbot backend for David Tandel's personal portfolio, built using **Node.js, Express.js, and Google Gemini API**. It enables visitors to interact with an AI assistant and learn about David's professional experience, technical skills, research work, and projects.

## 🚀 Project Overview

The backend provides a REST API that connects the React portfolio frontend with Google's Gemini AI model.

The chatbot uses predefined portfolio information to generate relevant, professional, and conversational responses while avoiding unsupported claims about David's background.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| Google Gemini API | AI-powered response generation |
| @google/genai | Gemini SDK |
| dotenv | Environment variable management |
| CORS | Cross-origin resource sharing |
| REST API | Frontend-backend communication |

## 📂 Project Structure

```text
server/
│
├── node_modules/
├── index.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ✨ Features Implemented

- AI-powered portfolio chatbot using Google Gemini.
- Answers questions about David's professional background.
- Provides information about technical skills and experience.
- Explains research experience and technical projects.
- Uses predefined portfolio context for accurate responses.
- Restricts responses to available portfolio information.
- Validates incoming user messages.
- Limits message length to prevent excessively large requests.
- Handles API errors gracefully.
- Configured CORS for React frontend integration.
- Secure API key management using environment variables.

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js (LTS version recommended).
- npm.
- Git.
- Google Gemini API key.

### 1. Navigate to the Server Directory

```bash
cd server
```

### 2. Install Dependencies

```bash
npm install
```

Alternatively, install the required packages:

```bash
npm install express cors dotenv @google/genai
```

### 3. Configure Environment Variables

Create a `.env` file inside the server directory:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

Generate your API key through [Google AI Studio](https://aistudio.google.com/apikey).

**Important:** Never expose your API key in frontend code or commit your `.env` file to GitHub.

### 4. Start the Backend Server

```bash
node index.js
```

The backend will run at:

```text
http://localhost:5000
```

Expected terminal output:

```text
Chatbot server running
```

## 🔌 API Documentation

### POST `/api/chat`

Generates an AI-powered response based on the visitor's message.

**Request URL:**

```text
http://localhost:5000/api/chat
```

**Request Headers:**

```json
{
  "Content-Type": "application/json"
}
```

**Request Body:**

```json
{
  "message": "Tell me about David's technical skills."
}
```

**Successful Response:**

```json
{
  "reply": "David has experience working with Java, Spring Boot, React.js, Angular, Node.js, Express.js, TypeScript, and MySQL."
}
```

### Error Responses

| Status Code | Description |
|---|---|
| 400 | Invalid or missing message |
| 400 | Message exceeds the allowed length |
| 500 | Unable to generate a response |

## 🔐 Security and Configuration

- API credentials are stored in environment variables.
- `.env` files are excluded from version control.
- CORS restricts requests to the configured frontend origin.
- Input validation prevents empty or excessively long messages.
- Gemini API credentials remain on the backend.
- API keys should never be committed to public repositories.

Recommended `.gitignore` configuration:

```gitignore
node_modules/
.env
```

## 🔗 Frontend Integration

The backend communicates with the React portfolio frontend through the `/api/chat` endpoint.

| Component | Technology |
|---|---|
| Frontend | React.js, TypeScript, Vite |
| Backend | Node.js, Express.js |
| AI Provider | Google Gemini API |
| Communication | REST API |
| Backend Port | 5000 |
| Frontend Port | 5173 |

## 🚧 Development Roadmap

Future improvements planned:

- [ ] Implement conversation history and multi-turn conversations.
- [ ] Add streaming AI responses.
- [ ] Implement API rate limiting.
- [ ] Improve error handling and retry mechanisms.
- [ ] Optimize token consumption.
- [ ] Expand the portfolio knowledge base.
- [ ] Deploy the backend to a cloud platform.
- [ ] Configure production CORS and environment variables.

## 👨‍💻 Author

**David Tandel**

Software Engineer | Full-Stack Development | Embedded Systems | IoT

- GitHub: [DavidTandel](https://github.com/DavidTandel)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/david-tandel)

---

⭐ If you find this project interesting, feel free to explore the repository and follow its development.

**Project Status:** Backend API implemented with Express.js and Google Gemini integration.