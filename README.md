

erDiagram

    USERS ||--o{ ACCESS_WINDOWS : "has"
    USERS ||--o{ ACCESS_WINDOWS : "creates"
    USERS ||--o{ ACCESS_LOGS : "generates"
    USERS ||--o{ AUTH_SESSIONS : "owns"
    ACCESS_WINDOWS o|--o{ ACCESS_LOGS : "records"

    USERS {
        string _id PK
        string name
        string email UK
        string password
        string role
        datetime createdAt
    }

    ACCESS_WINDOWS {
        string _id PK
        string userId FK
        datetime startTime
        datetime endTime
        string createdBy FK
        datetime createdAt
        datetime updatedAt
    }

    ACCESS_LOGS {
        string _id PK
        string userId FK
        string accessWindowId FK
        datetime attemptedAt
        string status
        string reason
    }

    AUTH_SESSIONS {
        string _id PK
        string userId FK
        string tokenId
        datetime expiresAt
        datetime createdAt
    }





# 🎯 Quiz Master

Quiz Master is a modern AI-powered quiz web application that generates dynamic quizzes based on any topic using Ollama. It provides a real-time quiz experience with a beautiful dark UI, animations, progress tracking, and AI-generated learning roadmaps.

---

## 🚀 Features

* 🧠 AI-generated quiz questions (10 MCQs per topic)
* 🎯 Real-time scoring system (out of 10)
* 📊 Performance visualization using bar charts
* 🧭 AI-generated roadmap based on score
* 🎉 Confetti animation for high scores
* 🌌 Dark technical UI with glowing and floating effects
* ⚡ Smooth animations and transitions
* 📈 Progress bar during quiz

---

## 🛠️ Tech Stack

* **Backend:** Python (Flask)
* **Frontend:** HTML, CSS, JavaScript
* **AI Engine:** Ollama (LLaMA3 model)
* **Charts:** Chart.js
* **Animations:** CSS + Canvas Confetti

---

## 📁 Project Structure

```
quiz-master/
│
├── app.py
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   └── script.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the project

```
git clone https://github.com/your-username/quiz-master.git
cd quiz-master
```

### 2. Install dependencies

```
pip install flask requests
```

### 3. Install and run Ollama

Download Ollama from: https://ollama.com

Then run:

```
ollama pull llama3
ollama run llama3
```

---

## 🧪 How It Works

1. Enter a topic (e.g., Python, DBMS, OS)
2. AI generates 10 MCQ questions
3. Answer questions one by one
4. Get score out of 10
5. View performance chart
6. Receive AI-generated roadmap for improvement

---

## 🎨 UI Highlights

* Glassmorphism cards
* Neon glow effects
* Smooth question transitions
* Interactive option selection
* Dynamic progress bar

---
