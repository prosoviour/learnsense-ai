# LearnSense AI

### Learning that adapts to you.

LearnSense AI is an adaptive AI-powered learning platform that personalizes educational responses based on student interactions, estimated learning states, and individual learning needs.

## Version 2.0

Version 2.0 transforms LearnSense AI from a frontend-only prototype into a full-stack AI-powered learning application with real-time AI integration, adaptive teaching strategies, conversational memory, and learning analytics.

## Key Features

- Real-time AI-powered tutoring
- Automatic learning state estimation
- Adaptive teaching strategies
- Conversational memory
- Student-controlled learning state correction
- Real-time session analytics
- Repeated question detection
- Personalized learning dashboard
- Markdown and programming code support
- Responsive user interface
- API error handling and automatic retries for temporary service failures

## Adaptive Learning Engine

LearnSense AI estimates learning states from conversational evidence and selects an appropriate teaching strategy.

| Learning State | Teaching Strategy |
|---|---|
| Engaged | Advanced Learning |
| Confused | Simplified Learning |
| Frustrated | Guided Learning |
| Bored | Interactive Learning |
| Uncertain | Foundational Learning |
| Unknown | Standard Learning |

Students can manually correct their estimated learning state to influence the next AI-generated response.

## Technology Stack

### Frontend

- React
- JavaScript
- Vite
- CSS3
- React Markdown
- Remark GFM

### Backend

- Java 17
- Spring Boot
- REST API
- Maven
- Jackson

### Artificial Intelligence

- Google Gemini API
- Gemini 3.5 Flash-Lite
- Structured JSON responses
- Context-aware prompt engineering

## System Architecture

```text
Student
   |
React Frontend
   |
Spring Boot REST API
   |
Adaptive Learning Engine
   |
Google Gemini API
   |
Personalized Learning Response
   |
Learning Insights and Analytics
```

## Getting Started

### Prerequisites

- Node.js and npm
- Java 17
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/prosoviour/learnsense-ai.git
cd learnsense-ai
```

### 2. Start the Backend

```bash
cd backend
```

Configure your Gemini API key:

```bash
export GEMINI_API_KEY="YOUR_API_KEY"
```

Start the Spring Boot application:

```bash
./mvnw spring-boot:run
```

Backend URL: http://localhost:8080

### 3. Start the Frontend

Open a separate terminal from the repository root.

```bash
cd frontend
npm ci
npm run dev
```

### 4. Launch LearnSense AI

Open http://localhost:5173 in your browser.

Keep both the frontend and backend servers running.

## Project Structure

```text
learnsense-ai/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── backend/
│   ├── src/
│   ├── .mvn/
│   ├── pom.xml
│   └── mvnw
├── docs/
├── .gitignore
└── README.md
```

## Production Build

### Frontend

```bash
cd frontend
npm run lint
npm run build
```

### Backend

From the repository root, with GEMINI_API_KEY configured:

```bash
cd backend
./mvnw clean package
```


## Learning Analytics

The application tracks:

- Questions asked
- Repeated questions
- Learning state changes
- Student corrections
- Tutor visits
- Recent learning state history
- Current adaptive teaching mode

## Security and Responsible AI

- API keys are managed through backend environment variables.
- Learning states are estimates rather than confirmed emotional measurements.
- Students can correct AI-generated learning state estimates.
- AI-generated educational responses may contain inaccuracies.
- The backend handles API failures and temporary service interruptions.

## Current Limitations

- Conversation history is maintained within the current browser session.
- No persistent database or user authentication.
- Learning state estimation is based on conversational text.
- Repeated question detection uses normalized text matching.
- The application is currently configured for local development.

## Version History

### V1.0

- Frontend-only learning prototype
- Manual learning state selection
- Predefined tutor responses
- Simulated learning analytics

### V2.0

- Full-stack architecture
- Real-time Gemini AI integration
- Automatic learning state estimation
- Adaptive teaching strategies
- Conversational memory
- Student feedback mechanism
- Real-time learning analytics
- Redesigned user interface

## Future Roadmap

- Persistent conversation history
- User authentication
- Database integration
- Dark and light themes
- Advanced learning analytics
- Semantic question similarity detection
- Cloud deployment

## Developer

**Soma Sekhar Damerla**

GitHub: https://github.com/prosoviour

---

LearnSense AI — Learning that adapts to you.