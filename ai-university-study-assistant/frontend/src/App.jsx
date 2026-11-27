import "./App.css";

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>StudyAI</h2>

        <nav>
          <button>Dashboard</button>
          <button>Study Materials</button>
          <button>AI Assistant</button>
          <button>Quizzes</button>
          <button>Analytics</button>
        </nav>
      </aside>

      <main className="main-content">
        <header>
          <h1>AI University Study Assistant</h1>
          <p>Your personalized AI-powered study companion.</p>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Study Materials</h3>
            <p>Upload and manage your notes, PDFs and lecture material.</p>
            <button>Upload Material</button>
          </div>

          <div className="card">
            <h3>AI Assistant</h3>
            <p>Ask questions and get answers from your study material.</p>
            <button>Ask AI</button>
          </div>

          <div className="card">
            <h3>Practice Quiz</h3>
            <p>Generate AI-powered quizzes to test your knowledge.</p>
            <button>Generate Quiz</button>
          </div>

          <div className="card">
            <h3>Learning Analytics</h3>
            <p>Track your performance and identify weak topics.</p>
            <button>View Analytics</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;