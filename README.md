# 🏛 Social Support Application with AI Assistance

A multi-step form wizard for citizens to apply for **financial assistance** with AI-assisttance help.

---

## Features

- Multi-step form wizard (Personal Info → Family & Financial Info → Situation Descriptions → Review)
- Validations with **React Hook Form**
- Global state persistence with **Redux Toolkit**
- “Help Me Write” button → **OpenAI GPT** suggests text
- i18n support (English + Arabic, RTL) for static labels and section titles
- Global snackbar notifications (success/error) using **axios interceptors**
- Secure backend proxy for OpenAI & form submission
- Responsive design with a clean interface
- Covered basic accessibility checks(Partial WCAG 2.1 Level A compliant)

---

## Project Structure

- **client/** – React frontend (Vite, TypeScript, MUI, React Hook Form, ).
- **server/** – Node.js backend (Express, Axios).

---

## Setup Instructions for running the app

**Unzip code folder**

**Backend Setup (server)**

1. cd server
2. npm install
3. edit server/.env file and add your Open AI API Key
   ➡️ OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
4. npm start
   ➡️ Server will run at: http://localhost:4000

**Frontend Setup**

5. cd.. to go back to client
6. npm install
7. npm start
   ➡️ Server will run at: http://localhost:5173

**Usage**

1. Open the frontend in your browser: http://localhost:5173
2. Fill out the multi-step form.
3. On Step 3, click Help Me Write → backend calls OpenAI and shows a suggested text.
4. On final step, click Submit → form data is posted to the backend.

⚠️ Note

## My OpenAI API key is currently quota exceeded, so I was unable to test against the live OpenAI API. Please test with your own API key.

## I successfully integrated and tested the app using Ollama (Mistral model) locally, and the AI assistance feature works as expected.

## You can easily switch between OpenAI, Ollama, and Mock mode in the backend (index.js) by uncommenting the relevant configuration.
