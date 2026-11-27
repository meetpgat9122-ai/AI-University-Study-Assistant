# 🎓 AI University Study Assistant

An AI-powered learning platform designed to help university students study smarter, understand concepts faster, and manage their academic journey through personalized AI assistance.

The platform aims to bring study materials, AI-powered question answering, quizzes, and learning analytics together in one place.

**Status:** 🚧 Under Active Development

---

## 📌 Overview

University students often need to switch between multiple tools to access study materials, clarify doubts, practice questions, and track their academic progress.

The **AI University Study Assistant** aims to solve this problem through a centralized learning platform powered by Artificial Intelligence.

Students can interact with an AI assistant, work with academic resources, practice through quizzes, and gain insights into their learning progress.

The project combines a modern web application architecture with LLM integration, Retrieval-Augmented Generation (RAG), and learning analytics.

## ✨ Key Features

The following features are part of the project's development roadmap. Their implementation status will evolve as development progresses.

- **AI Study Assistant:** Ask academic questions and receive AI-generated explanations.
- **Study Materials Management:** Organize and access university learning resources.
- **RAG-Based Question Answering:** Use relevant academic documents as context for AI-generated responses.
- **AI-Powered Quizzes:** Generate practice questions to support active learning.
- **Learning Analytics:** Analyze learning activity and identify areas that need improvement.
- **Personalized Learning:** Work towards a more tailored learning experience based on student activity.
- **Authentication:** Secure user registration and login.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| AI / LLM | Groq API |
| AI Framework | LangChain |
| AI Service | Python, FastAPI |
| AI Techniques | RAG, Embeddings, Vector Search |
| Authentication | JWT, bcrypt |

## 🏗️ System Architecture

The application follows a modular architecture that separates frontend interactions, backend business logic, database operations, and AI processing.

```text
                 ┌──────────────────────┐
                 │      Student         │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   React Frontend     │
                 │   (Vite / JS)        │
                 └──────────┬───────────┘
                            │ REST API
                            ▼
                 ┌──────────────────────┐
                 │  Node.js + Express  │
                 │  Main Backend       │
                 └───────┬──────────────┘
                         │
              ┌──────────┴──────────┐
              │                     │
              ▼                     ▼
    ┌─────────────────┐   ┌────────────────────┐
    │    MongoDB      │   │  Python FastAPI    │
    │    Database     │   │  AI Service        │
    └─────────────────┘   └─────────┬──────────┘
                                    │
                                    ▼
                          ┌────────────────────┐
                          │  RAG / LangChain   │
                          │  Embeddings        │
                          │  Vector Search     │
                          └─────────┬──────────┘
                                    │
                                    ▼
                          ┌────────────────────┐
                          │    Groq LLM API    │
                          └────────────────────┘
```

### Architecture Responsibilities

**1. React Frontend**
- Provides the student-facing interface.
- Handles navigation, user interactions, and dashboard components.
- Communicates with backend APIs.

**2. Node.js and Express Backend**
- Handles REST API requests.
- Manages authentication and authorization.
- Implements application business logic.
- Communicates with the database and AI service.

**3. MongoDB**
- Stores application data.
- Supports user and application-related data management.

**4. Python and FastAPI AI Service**
- Provides a separate service for AI and learning analytics functionality.
- Supports document processing and AI-related operations.

**5. AI Processing**
- Uses embeddings and vector search to retrieve relevant context.
- Uses RAG to ground responses in relevant learning materials.
- Integrates with the Groq API for LLM-generated responses.

## 🧠 How RAG Works

Retrieval-Augmented Generation (RAG) is an important part of the planned AI study assistant.

Instead of relying only on the LLM's pretrained knowledge, RAG allows the system to retrieve relevant information from academic documents before generating an answer.

The general workflow is:

1. **Document Ingestion:** Academic documents are uploaded and processed.
2. **Text Chunking:** Documents are divided into smaller, meaningful chunks.
3. **Embedding Generation:** Text chunks are converted into vector representations.
4. **Vector Storage:** Embeddings are stored for similarity-based retrieval.
5. **User Query:** A student asks a question.
6. **Retrieval:** Relevant document chunks are retrieved using semantic similarity.
7. **Context Augmentation:** Retrieved content is added to the LLM prompt.
8. **Response Generation:** The LLM generates a context-aware response.

```text
Academic Documents
        │
        ▼
   Text Chunking
        │
        ▼
 Embedding Generation
        │
        ▼
    Vector Store
        │
        │
Student Query
        │
        ▼
 Query Embedding
        │
        ▼
 Semantic Retrieval
        │
        ▼
 Relevant Context
        │
        ▼
    Groq LLM
        │
        ▼
  AI-Generated Answer
```

## 📂 Project Structure

```text
AI-University-Study-Assistant/
│
├── ai-university-study-assistant/
│   │
│   ├── backend/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── ...
│   │
│   ├── frontend/
│   │   ├── src/
│   │   ├── public/
│   │   └── ...
│   │
│   └── ...
│
├── .gitignore
└── README.md
```

*The directory structure may evolve as the project grows.*

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Python 3
- MongoDB or a MongoDB Atlas account
- Git
- A Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/meetpgat9122-ai/AI-University-Study-Assistant.git
```

```bash
cd AI-University-Study-Assistant
```

### 2. Navigate to the Application Folder

```bash
cd ai-university-study-assistant
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Use the actual environment variable names required by your backend configuration.

Start the backend using the start script defined in `package.json`.

For example, if your project uses a development script:

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd ai-university-study-assistant/frontend
npm install
```

Configure the frontend API URL if required by your application.

Start the frontend using the script defined in its `package.json`.

For example:

```bash
npm run dev
```

### 5. Python AI Service Setup

If the FastAPI service is maintained separately, navigate to its directory and create a virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
```

Install the dependencies listed in its `requirements.txt`:

```bash
pip install -r requirements.txt
```

Start the FastAPI application using its configured entry point. For example:

```bash
uvicorn main:app --reload
```

*Adjust the entry point and commands to match the actual service structure.*

## 🔐 Environment Variables and Security

Sensitive credentials must never be committed to GitHub.

- Store API keys and database credentials in local `.env` files.
- Keep `.env` files excluded through `.gitignore`.
- Use `.env.example` to document required environment variables without including real credentials.
- Never expose JWT secrets or API keys in frontend code.

## 🚀 Future Improvements

- [ ] Complete and refine AI-powered academic question answering.
- [ ] Implement document ingestion and RAG pipeline.
- [ ] Improve quiz generation and evaluation.
- [ ] Develop personalized learning recommendations.
- [ ] Expand learning analytics and progress visualization.
- [ ] Improve UI/UX and accessibility.
- [ ] Add automated testing.
- [ ] Deploy the application.

## 🎯 Project Objective

The long-term goal is to build an intelligent academic companion that makes learning more accessible, interactive, and personalized.

By combining modern web technologies with LLMs, retrieval-based AI, and learning analytics, the platform aims to help students move beyond simply accessing information towards understanding and applying knowledge.

## 👨‍💻 Developer

**Priyanshu Kumar**

B.Tech – Electronics and Communication Engineering  
National Institute of Technology, Silchar

- GitHub: [@meetpgat9122-ai](https://github.com/meetpgat9122-ai)
- LinkedIn: [Priyanshu Kumar](https://www.linkedin.com/in/priyanshu-kumar-b69336276/)

---

⭐ If you find this project interesting, consider starring the repository!

**Built with the goal of making university learning smarter through AI.**
