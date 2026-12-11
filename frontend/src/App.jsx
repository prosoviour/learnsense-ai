
import { useState, useEffect, useRef  } from "react";
import "./App.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const teachingModes = {
  Engaged: "Advanced Learning",
  Confused: "Simplified Learning",
  Frustrated: "Guided Learning",
  Bored: "Interactive Learning",
  Uncertain: "Foundational Learning",
  Unknown: "Standard Learning",
};

function App() {
  const [screen, setScreen] = useState("login");
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const [emotion, setEmotion] = useState("Unknown");
  const [tutorMode, setTutorMode] = useState("Standard Learning");
  const [emotionReason, setEmotionReason] = useState( "Not enough information yet." );

  const [emotionHistory, setEmotionHistory] = useState([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [emotionChanges, setEmotionChanges] = useState(0);
  const [repeatedQuestions, setRepeatedQuestions] = useState(0);
  const [sessionCount, setSessionCount] = useState(0);
  const [feedbackCount, setFeedbackCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [correctedEmotion, setCorrectedEmotion] = useState(null);
  const [showInsights, setShowInsights] = useState(true);
const [copiedMessage, setCopiedMessage] = useState(null);

const chatEndRef = useRef(null);
const copyTimeoutRef = useRef(null);

useEffect(() => {
  if (screen === "tutor") {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }
}, [messages, loading, screen]);

const copyMessage = async (text, index) => {
  try {
    await navigator.clipboard.writeText(text);

    setCopiedMessage(index);

    clearTimeout(copyTimeoutRef.current);

    copyTimeoutRef.current = setTimeout(() => {
      setCopiedMessage(null);
    }, 2000);

  } catch (error) {
    console.error("Unable to copy message:", error);
  }
};

useEffect(() => {
  return () => {
    clearTimeout(copyTimeoutRef.current);
  };
}, []);

  const updateEmotion = (value, reason) => {
    const nextEmotion = Object.hasOwn(teachingModes, value)
      ? value
      : "Unknown";

    if (nextEmotion !== emotion) {
      setEmotionChanges((prev) => prev + 1);
    }

    setEmotion(nextEmotion);
    setTutorMode(teachingModes[nextEmotion]);
    setEmotionReason(reason);

    setEmotionHistory((prev) => [...prev, nextEmotion]);
  };

const handleEmotionChange = (value) => {
  setCorrectedEmotion(value);

  updateEmotion(
    value,
    "Learning state corrected by the student."
  );

  setFeedbackCount((prev) => prev + 1);
};

  const startSession = () => {
    setSessionCount((prev) => prev + 1);
    setScreen("tutor");
  };

  const sendMessage = async () => {
    const currentQuestion = question.trim();

    if (!currentQuestion || loading) return;

    const studentMessage = {
      sender: "student",
      text: currentQuestion,
    };

   const normalizeQuestion = (text) =>
  text
    .toLowerCase()
    .replace(/[?!.,]+$/g, "")
    .trim()
    .replace(/\s+/g, " ");

const isRepeated = messages.some(
  (msg) =>
    msg.sender === "student" &&
    normalizeQuestion(msg.text) ===
      normalizeQuestion(currentQuestion)
);

    if (isRepeated) {
      setRepeatedQuestions((prev) => prev + 1);
    }

    setMessages((prev) => [...prev, studentMessage]);
    setQuestionCount((prev) => prev + 1);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/tutor",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
body: JSON.stringify({
  question: currentQuestion,
  emotion: emotion,
  topic: topic,
  history: messages
    .filter((msg) => !msg.isError)
    .slice(-20),
  correctedEmotion: correctedEmotion,
  studentName: name,
}),
        }
      );

 if (!response.ok) {
  console.error("API Status:", response.status);

  let errorMessage;

  switch (response.status) {
    case 429:
      errorMessage =
        "The AI service has reached its usage limit. Please try again later.";
      break;

    case 503:
      errorMessage =
        "The AI service is temporarily unavailable. Please try again shortly.";
      break;

    case 502:
      errorMessage =
        "The AI service could not generate a valid response. Please try again.";
      break;

    default:
      errorMessage =
        "Something went wrong. Please try again.";
  }

  throw new Error(errorMessage);
}

      const result = await response.json();
      setCorrectedEmotion(null);

      updateEmotion(
        result.emotion || "Unknown",
        result.reasoning || "Insufficient information."
      );

      const tutorMessage = {
        sender: "tutor",
        text: result.answer || "No response received.",
      };

      setMessages((prev) => [...prev, tutorMessage]);
} catch (error) {
  console.error(error);

  setMessages((prev) => [
    ...prev,
    {
      sender: "tutor",
      text:
        error instanceof TypeError
          ? "Unable to connect to the server. Please check your connection and try again."
          : error.message || "Something went wrong. Please try again.",
      isError: true,
    },
  ]);
} finally {
      setLoading(false);
    }
  };

  
  if (screen === "tutor") {
    return (
      <div className="tutor-page">

        {/* Navigation Header */}

        <header className="tutor-header">

          <div className="dashboard-logo">
            <div className="dashboard-logo-icon">LS</div>

            <div className="tutor-brand-name">
              <span>LearnSense AI</span>
              <small>Personalized AI Tutor</small>
            </div>
          </div>

          <div className="tutor-header-actions">

            <button
              className="header-action-button"
              onClick={() => setShowInsights(!showInsights)}
              aria-expanded={showInsights}
              aria-controls="learning-insights"
            >
              {showInsights ? "Hide Insights" : "Show Insights"}
            </button>

            <button
              className="header-action-button"
              disabled={loading}
              onClick={() => setScreen("dashboard")}
            >
              ← Dashboard
            </button>

            <div className="profile-avatar">
              {(name.trim()[0] || "S").toUpperCase()}
            </div>

          </div>

        </header>

        {/* Main Tutor Workspace */}

        <main
          className={
            showInsights
              ? "tutor-workspace"
              : "tutor-workspace insights-hidden"
          }
        >

          {/* Conversation Section */}

          <section className="conversation-panel">

            <div className="conversation-header">

              <div className="conversation-topic-icon">
                📚
              </div>

              <div>
                <h2>{topic || "General Learning"}</h2>
                <p>Current learning topic</p>
              </div>

            </div>

            <div
              className="conversation-messages"
              role="log"
              aria-label="Tutor conversation"
              aria-live="polite"
            >

              {/* Welcome Message */}

              <div className="chat-row ai-row">

                <div className="chat-avatar ai-avatar">
                  ✦
                </div>

                <div className="chat-content">

                  <div className="chat-sender">
                    LearnSense AI
                  </div>

                  <div className="chat-text">

                    <p>
                      Hello {name || "Student"}! 👋
                    </p>

                    <p>
                      Welcome to your personalized learning
                      space. Let's explore{" "}
                      {topic || "something new"} together.
                    </p>

                    <p>
                      What would you like to understand today?
                    </p>

                  </div>

                </div>

              </div>

              {/* Conversation Messages */}

              {messages.map((msg, index) => (

                <div
                  key={index}
                  className={
                    msg.sender === "student"
                      ? "chat-row user-row"
                      : "chat-row ai-row"
                  }
                >

                  <div
                    className={
                      msg.sender === "student"
                        ? "chat-avatar user-avatar"
                        : "chat-avatar ai-avatar"
                    }
                  >
                    {msg.sender === "student"
                      ? (name.trim()[0] || "S").toUpperCase()
                      : "✦"}
                  </div>

                  <div
                    className={
                      msg.isError
                        ? "chat-content chat-error"
                        : "chat-content"
                    }
                  >

                    <div className="chat-sender">
                      {msg.sender === "student"
                        ? "You"
                        : "LearnSense AI"}
                    </div>

                    <div className="chat-text">

                      {msg.sender === "student" ? (
                        <p>{msg.text}</p>
                      ) : (
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                        >
                          {msg.text}
                        </ReactMarkdown>
                      )}

                    </div>

                    {msg.sender === "tutor" && !msg.isError && (

                      <div className="message-actions">

                        <button
                          className="copy-message-button"
                          onClick={() =>
                            copyMessage(msg.text, index)
                          }
                        >
                          {copiedMessage === index
                            ? "✓ Copied"
                            : "⧉ Copy response"}
                        </button>

                      </div>

                    )}

                  </div>

                </div>

              ))}

              {/* Loading Indicator */}

              {loading && (

                <div className="chat-row ai-row">

                  <div className="chat-avatar ai-avatar">
                    ✦
                  </div>

                  <div className="chat-content">

                    <div className="chat-sender">
                      LearnSense AI
                    </div>

                    <div className="thinking-indicator">

                      <span></span>
                      <span></span>
                      <span></span>

                      <small>Preparing your response...</small>

                    </div>

                  </div>

                </div>

              )}

              {/* Automatic Scrolling Reference */}

              <div ref={chatEndRef} />

            </div>

            {/* Message Composer */}

            <div className="composer-section">

              <form
                className="message-composer"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
              >

                <textarea
                  placeholder="Ask anything you want to learn..."
                  aria-label="Your question"
                  value={question}
                  rows={2}
                  disabled={loading}
                  onChange={(e) =>
                    setQuestion(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" &&
                      !e.shiftKey &&
                      !e.nativeEvent.isComposing
                    ) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                />

                <div className="composer-actions">

                  <span className="composer-hint">
                    Shift + Enter for a new line
                  </span>

                  <button
                    type="submit"
                    className="send-message-button"
                    disabled={loading || !question.trim()}
                    aria-label="Send message"
                  >
                    {loading ? "..." : "↑"}
                  </button>

                </div>

              </form>

              <p className="ai-disclaimer">
                AI responses may contain mistakes.
                Verify important information.
              </p>

            </div>

          </section>

          {/* Learning Insights Panel */}

          {showInsights && (

            <aside
              className="insights-panel"
              id="learning-insights"
            >

              <div className="insights-header">

                <h2>Learning Insights</h2>

                <p>
                  Understand your learning experience.
                </p>

              </div>

              {/* Current Learning State */}

              <div className="insight-card">

                <h3>Current Learning State</h3>

                <div
                  className={
                    `learning-state-indicator ${emotion.toLowerCase()}`
                  }
                >
                  <span className="state-dot"></span>
                  {emotion}
                </div>

                <small>
                  AI estimate or student correction
                </small>

              </div>

              {/* Teaching Strategy */}

              <div className="insight-card">

                <h3>Adaptive Teaching Mode</h3>

                <div className="teaching-mode-value">
                  {tutorMode}
                </div>

              </div>

              {/* Observed Evidence */}

              <div className="insight-card">

                <h3>Observed Evidence</h3>

                <p>{emotionReason}</p>

              </div>

              {/* Student Correction */}

              <div className="insight-card">

                <h3>
                  <label htmlFor="learning-state">
                    Correct Your Learning State
                  </label>
                </h3>

                <p>
                  Tell us how you are feeling about
                  your learning experience.
                </p>

                <select
                  id="learning-state"
                  value={emotion}
                  disabled={loading}
                  onChange={(e) =>
                    handleEmotionChange(e.target.value)
                  }
                >

                  {Object.keys(teachingModes).map((state) => (

                    <option key={state} value={state}>
                      {state}
                    </option>

                  ))}

                </select>

              </div>

              {/* Learning State History */}

              <div className="insight-card">

                <h3>Learning State History</h3>

                {emotionHistory.length === 0 ? (

                  <p>No interactions yet.</p>

                ) : (

                  <div className="state-history">

                    {emotionHistory.slice(-5).map(
                      (item, index) => (

                        <div
                          key={index}
                          className={
                            `history-item ${item.toLowerCase()}`
                          }
                        >
                          <span className="state-dot"></span>
                          {item}
                        </div>

                      )
                    )}

                  </div>

                )}

              </div>

              {/* Session Analytics */}

              <div className="insight-card">

                <h3>Session Analytics</h3>

                <div className="analytics-list">

                  {[
                    {
                      label: "Questions Asked",
                      value: questionCount
                    },
                    {
                      label: "Repeated Questions",
                      value: repeatedQuestions
                    },
                    {
                      label: "State Changes",
                      value: emotionChanges
                    },
                    {
                      label: "Student Corrections",
                      value: feedbackCount
                    }
                  ].map((item) => (

                    <div
                      className="analytics-row"
                      key={item.label}
                    >
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>

                  ))}

                </div>

              </div>

              {/* Learning State Disclaimer */}

              <div className="insights-disclaimer">

                <small>
                  Learning states are estimates, not
                  confirmed measurements of emotions
                  or attention.
                </small>

              </div>

            </aside>

          )}

        </main>

      </div>
    );
  }


  
  if (screen === "dashboard") {
    return (
      <div className="dashboard-page">

        <header className="dashboard-header">

          <div className="dashboard-logo">
            <div className="dashboard-logo-icon">LS</div>
            <span>LearnSense AI</span>
          </div>

          <div className="dashboard-profile">

            <div className="profile-avatar">
              {(name.trim()[0] || "S").toUpperCase()}
            </div>

            <span>{name || "Student"}</span>

          </div>

        </header>

        <main className="dashboard-main">

          <section className="dashboard-welcome">

            <h1>
              {sessionCount > 0 ? "Welcome back" : "Welcome"},
              {" "}{name || "Student"}!
            </h1>

            <p>
              Your personalized learning workspace.
            </p>

          </section>

          <section className="learning-banner">

            <div className="learning-banner-content">

              <span className="banner-tag">
                YOUR LEARNING JOURNEY
              </span>

              <h2>
                Explore {topic || "something new"}
              </h2>

              <p>
                Build your knowledge with your adaptive
                AI tutor. Ask questions, explore concepts,
                and learn at your own pace.
              </p>

              <button
                className="launch-tutor-button"
                onClick={startSession}
              >
                {sessionCount > 0
                  ? "Continue Learning"
                  : "Start Tutor Session"} →
              </button>

            </div>

            <div
              className="banner-decoration"
              aria-hidden="true"
            >
              ✦
            </div>

          </section>

          <section className="learning-overview">

            <div className="section-heading">

              <h2>Learning overview</h2>

              <p>
                Track your interactions and learning progress.
              </p>

            </div>

            <div className="dashboard-stats">

              {[
                {
                  icon: "💬",
                  label: "Questions Asked",
                  value: questionCount
                },
                {
                  icon: "📚",
                  label: "Tutor Visits",
                  value: sessionCount
                },
                {
                  icon: "↻",
                  label: "Repeated Questions",
                  value: repeatedQuestions
                },
                {
                  icon: "🧠",
                  label: "Learning State",
                  value: emotion
                },
                {
                  icon: "✦",
                  label: "Teaching Mode",
                  value: tutorMode
                },
                {
                  icon: "↗",
                  label: "Learning State Changes",
                  value: emotionChanges
                }
              ].map((stat) => (

                <div
                  className="dashboard-stat"
                  key={stat.label}
                >

                  <div
                    className="stat-icon"
                    aria-hidden="true"
                  >
                    {stat.icon}
                  </div>

                  <span className="stat-label">
                    {stat.label}
                  </span>

                  <div className="stat-value">
                    {stat.value}
                  </div>

                </div>

              ))}

            </div>

          </section>

          <section className="dashboard-tip">

            <div
              className="tip-icon"
              aria-hidden="true"
            >
              💡
            </div>

            <div>

              <h3>Learn at your own pace</h3>

              <p>
                Your AI tutor adapts its teaching approach
                based on your interactions and learning needs.
              </p>

            </div>

          </section>

          <footer className="dashboard-footer">
            LearnSense AI · Version 2.0
          </footer>

        </main>

      </div>
    );
  }



  return (
    <div className="welcome-page">

      <div className="welcome-brand">

        <div className="brand-logo">
          <div className="logo-icon">LS</div>
          <span>LearnSense AI</span>
        </div>

        <div className="brand-content">

          <div className="brand-tag">
            YOUR PERSONALIZED AI TUTOR
          </div>

          <h1>Learning that adapts to you.</h1>

          <p>
            Discover a personalized learning experience
            that adapts to your needs, understands your
            challenges, and helps you learn at your own pace.
          </p>

          <div className="brand-features">

            <div className="brand-feature">
              <span className="feature-icon">✦</span>
              <span>Personalized AI tutoring</span>
            </div>

            <div className="brand-feature">
              <span className="feature-icon">✦</span>
              <span>Adaptive teaching strategies</span>
            </div>

            <div className="brand-feature">
              <span className="feature-icon">✦</span>
              <span>Real-time learning insights</span>
            </div>

          </div>

        </div>

        <div className="brand-footer">
          LearnSense AI · Version 2.0
        </div>

      </div>

      <div className="welcome-form-section">

        <div className="welcome-form">

          <div className="welcome-heading">

            <span className="welcome-tag">
              GET STARTED
            </span>

            <h2>Start your learning journey</h2>

            <p>
              Set up your personalized learning experience.
            </p>

          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              if (name.trim() && topic.trim()) {
                setScreen("dashboard");
              }
            }}
          >

            <div className="form-group">

              <label htmlFor="student-name">
                Your name
              </label>

              <input
                id="student-name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

            </div>

            <div className="form-group">

              <label htmlFor="learning-topic">
                What would you like to learn?
              </label>

              <input
                id="learning-topic"
                type="text"
                placeholder="Java, Python, Mathematics..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
              />

            </div>

            <div className="suggested-topics">

              <p>Popular learning topics</p>

              <div className="topic-list">

                {[
                  "Java",
                  "Python",
                  "Mathematics",
                  "Artificial Intelligence",
                  "Project Management"
                ].map((item) => (

                  <button
                    key={item}
                    type="button"
                    className={
                      topic === item
                        ? "topic-chip selected"
                        : "topic-chip"
                    }
                    onClick={() => setTopic(item)}
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

            <button
              type="submit"
              className="start-learning-button"
              disabled={!name.trim() || !topic.trim()}
            >
              Start Learning →
            </button>

          </form>

          <div className="welcome-footer">
            Learn at your own pace, in your own way.
          </div>

        </div>

      </div>

    </div>
  );

}

export default App;
