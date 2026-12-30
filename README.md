&#x20;\<div align="center">

# 🍰 BriefReady

### Turn client messages into clear project briefs — without guessing.

**Understand better. Clarify faster. Start projects with confidence.**

\<p>   \<img src="[https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" alt="React"/>   \<img src="[https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)" alt="FastAPI"/>   \<img src="[https://img.shields.io/badge/Groq-AI-orange?style=for-the-badge](https://img.shields.io/badge/Groq-AI-orange?style=for-the-badge)" alt="Groq"/>   \<img src="[https://img.shields.io/badge/Status-Live-success?style=for-the-badge](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)" alt="Live"/> \</p>

\<p>   \<a href="[https://briefready-omega-one.vercel.app](https://briefready-omega-one.vercel.app)">\<strong>🌐 Live Demo\</strong>\</a>   \&nbsp; | \&nbsp;   \<a href="[https://github.com/uma-289/briefready](https://github.com/uma-289/briefready)">\<strong>💻 Source Code\</strong>\</a>   \&nbsp; | \&nbsp;   \<a href="[https://briefready-api-fum9.onrender.com/api/health](https://briefready-api-fum9.onrender.com/api/health)">\<strong>⚡ API Health\</strong>\</a> \</p>

\</div>

---

## 📌 1. About BriefReady

BriefReady is an AI-powered client requirement clarification tool designed for freelancers, agencies and service providers.

Clients often explain their project ideas through informal messages. These messages may contain incomplete requirements, ambiguous words or missing information.

BriefReady transforms these messages into structured project briefs, identifies missing details, generates clarification questions and helps incorporate client replies.

**Our core principle: Never guess what the client means. Ask, clarify and confirm.**

## 🎯 2. Problem Statement

Understanding client requirements is one of the biggest challenges in project-based work.

Common problems include:

- Incomplete or unclear client messages.
- Missing project details and deliverables.
- Ambiguous words and expectations.
- Contradictory information in client replies.
- Repeated communication to clarify requirements.
- Misunderstandings that can cause project delays and scope changes.

## 💡 3. Our Solution

BriefReady provides a structured workflow to turn informal client messages into actionable project requirements.

Instead of silently assuming missing information, it identifies uncertainty and encourages clarification before work begins.

## ✨ 4. Key Features

| Feature                  | Description                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------- |
| AI Requirement Analysis  | Analyses informal client messages and extracts project requirements.               |
| Structured Project Brief | Organises information into deliverables, features, content, constraints and dates. |
| Clarification Questions  | Generates questions about missing or uncertain information.                        |
| Fork Cards               | Presents possible meanings of ambiguous words.                                     |
| Reply Merge              | Incorporates additional client replies and highlights possible conflicts.          |
| Final Brief              | Produces an updated, organised project brief.                                      |
| Checklist                | Creates a checklist of project requirements.                                       |
| Copy Options             | Allows users to copy the brief and clarification questions.                        |

## 🔄 5. How It Works

1. **Enter a client message:** Paste the client's original project requirement.
2. **Analyse:** AI processes the message and identifies important information.
3. **Generate a brief:** Requirements are organised into structured sections.
4. **Clarify:** Review questions about missing details and ambiguous words.
5. **Merge replies:** Add the client's answers to update the brief.
6. **Resolve conflicts:** Review possible conflicts and select the appropriate information.
7. **Finalise:** Review the final brief and checklist.

## 🏗️ 6. System Architecture

```text
           USER
             |
             v
       React Frontend
          (Vite)
             |
             v
       FastAPI Backend
          (Python)
             |
             v
          Groq API
             |
             v
     GPT-OSS-120B Model
             |
             v
     Structured AI Output
             |
             v
       React Frontend
             |
             v
     Final Brief & Checklist
```

### Architecture Decisions

- React provides the interactive user interface.
- Vite handles frontend development and production builds.
- FastAPI provides backend API endpoints.
- Groq provides AI inference.
- The AI model helps analyse client messages and generate structured information.
- Vercel hosts the frontend.
- Render hosts the backend.

## 🛠️ 7. Technology Stack

| Technology          | Purpose                         |
| ------------------- | ------------------------------- |
| React               | Frontend user interface         |
| Vite                | Frontend development and build  |
| Python              | Backend programming             |
| FastAPI             | Backend API framework           |
| Groq API            | AI inference service            |
| openai/gpt-oss-120b | AI model                        |
| Git & GitHub        | Version control and source code |
| Vercel              | Frontend deployment             |
| Render              | Backend deployment              |

## 🚀 8. Live Application

**Try BriefReady here:**

[https://briefready-omega-one.vercel.app](https://briefready-omega-one.vercel.app)

**Source code:**

[https://github.com/uma-289/briefready](https://github.com/uma-289/briefready)

**Backend health endpoint:**

[https://briefready-api-fum9.onrender.com/api/health](https://briefready-api-fum9.onrender.com/api/health)

## 💻 9. Run Locally

### Prerequisites

Install the following:

- Python 3
- Node.js and npm
- Git
- A Groq API key

### Step 1: Clone the repository

```bash
git clone https://github.com/uma-289/briefready.git
cd briefready
```

### Step 2: Set up the backend

Open a terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Create a file named `.env` inside the `backend` folder.

Add:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
ALLOWED_ORIGINS=http://localhost:5173
```

Replace `your_groq_api_key` with your own private API key.

Start the backend:

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://localhost:8000`

### Step 3: Set up the frontend

Open a second terminal at the project root:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Open:

`http://localhost:5173`

### Step 4: Run backend tests

Open another terminal:

```bash
cd backend
```

Activate the virtual environment if necessary, then run:

```bash
pytest
```

## 🔐 10. Privacy and Security

BriefReady is designed with privacy awareness.

- Users are advised to remove phone numbers, passwords and private information before submitting text.
- API keys are stored in environment variables.
- Secret credentials are not included in the public GitHub repository.
- `.env` files are excluded through `.gitignore`.
- Client information should be reviewed before sharing or processing.
- AI-generated information should be verified by the user.

## 🧪 11. Testing and Improvements

Initial backend testing completed with four passing tests.

Manual testing was performed using a sample bakery website requirement.

Tested workflows include:

- Client requirement analysis.
- Structured project brief generation.
- Clarification question generation.
- Ambiguous requirement identification.
- Reply Merge and conflict resolution.
- Copying generated briefs and questions.

Further improvements are being developed to make reply extraction more complete and conflict detection more accurate.

## ⚠️ 12. Known Limitations

- AI may occasionally miss details in long or complex client replies.
- Ambiguous language may require manual clarification.
- Conflict detection may sometimes flag additional information as a conflict.
- AI-generated briefs require human review.
- BriefReady does not replace formal agreements or contracts.

## 🔮 13. Future Scope

- More reliable extraction of client responses.
- Improved conflict detection.
- Downloadable project briefs in PDF format.
- Improved accessibility and multilingual support.
- Better requirement tracking.
- More detailed project scope management.


## ❤️ 14. Our Vision

BriefReady aims to make project communication clearer and reduce misunderstandings between clients and service providers.

**Because every successful project starts with understanding the requirements.**

---

\<div align="center">

### Built with ❤️ for clearer client communication.

**BriefReady — Clarify Before You Create.**

\</div>
