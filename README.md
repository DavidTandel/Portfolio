# David Tandel - Personal Portfolio

A full-stack personal portfolio application built to showcase my professional experience, technical skills, projects, education, and extracurricular activities. The application also includes an AI-powered chatbot to provide interactive assistance and answer questions about my portfolio.

## 🚀 Project Overview

This repository contains two independent components:

1. **Frontend (`my-portfolio/`)** – A responsive personal portfolio website developed using React.js and TypeScript.
2. **Backend (`server/`)** – A Node.js-based backend responsible for handling chatbot requests and integrating AI capabilities.

The frontend communicates with the backend to provide an interactive chatbot experience for visitors.

## 📁 Project Structure

```text
portfolio/
│
├── my-portfolio/          # React frontend application
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
│
├── server/                # Chatbot backend application
│   ├── index.js
│   ├── package.json
│   └── ...
│
└── README.md              # Main project documentation
```

## 🛠️ Technology Stack

### Frontend – Personal Portfolio

- React.js
- TypeScript
- Vite
- CSS
- Framer Motion
- Lucide React
- React Icons

### Backend – AI Chatbot

- Node.js
- Express.js
- JavaScript
- REST APIs
- LLM API Integration

## ✨ Key Features

### Personal Portfolio
- Responsive dashboard-style user interface.
- Professional introduction and profile information.
- Technical skills and technology stack.
- Professional experience and research experience.
- Academic projects and research publications.
- Education and extracurricular activities.
- Contact information and social media links.

### AI-Powered Chatbot
- Interactive chatbot integrated into the portfolio.
- Backend API for processing user queries.
- AI-powered responses using LLM API integration.
- Provides information about professional experience, skills, projects, and other portfolio details.
- Separates frontend presentation from backend chatbot processing.

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd portfolio
```

### 2. Start the Frontend

```bash
cd my-portfolio
npm install
npm run dev
```

The frontend application will typically be available at:

```text
http://localhost:5173
```

### 3. Start the Backend

Open another terminal:

```bash
cd server
npm install
node index.js
```

The backend will run on the port configured in its environment or server configuration.

**Note:** Configure the required API keys and environment variables before starting the chatbot backend. Do not commit API keys or sensitive credentials to the repository.

## 🔗 Application Architecture

```text
          User / Visitor
                |
                v
       React Portfolio Frontend
          (my-portfolio/)
                |
                | HTTP Requests
                v
        Node.js / Express API
             (server/)
                |
                v
          LLM API Service
                |
                v
        AI-Generated Response
                |
                v
       React Chatbot Interface
```

## 🔮 Future Enhancements

- Improve chatbot context awareness and response accuracy.
- Add more interactive portfolio features.
- Enhance backend security and API validation.
- Deploy frontend and backend to cloud platforms.
- Optimize application performance and responsiveness.

## 👨‍💻 Author

**David Tandel**

- GitHub: [DavidTandel](https://github.com/DavidTandel)
- Portfolio: [Personal Portfolio](https://portfolio-kq9hut.amplify.app/)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/david-tandel)

---

⭐ If you find this project interesting, feel free to explore the repository and connect with me!