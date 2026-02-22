# Yojana Setu AI – Intelligent AI Assistant

## Overview
Yojana Setu AI is a professional, ChatGPT-style AI assistant built with React, Tailwind CSS, and the Google Gemini API. It features a clean, dark-themed interface with session management and markdown support.

## Features
- **ChatGPT-Style UI**: A modern, dark-themed interface with a sidebar for chat history.
- **Session Management**: Automatically saves chat sessions to local storage.
- **Markdown Support**: Renders AI responses with full markdown formatting (code blocks, lists, etc.).
- **Conversation Context**: Maintains history within each session for intelligent follow-up responses.
- **Responsive Design**: Works seamlessly on desktop and mobile devices.
- **Fast & Reliable**: Powered by Gemini 3 Flash for low-latency responses.

## Tech Stack
- **Frontend**: React 19, Tailwind CSS 4, Lucide Icons, Motion (Framer Motion).
- **Backend**: Node.js, Express (serving as the application host).
- **AI**: Google Gemini API (integrated via `@google/genai`).

## Project Structure
- `src/App.tsx`: Main application logic and UI.
- `server.ts`: Express server for hosting and API routing.
- `src/index.css`: Global styles and Tailwind configuration.
- `metadata.json`: Application metadata and permissions.
