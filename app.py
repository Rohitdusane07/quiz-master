from flask import Flask, render_template, request, jsonify
import requests
import json
import re

app = Flask(__name__)

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3"


# ================= QUIZ GENERATION =================
def generate_quiz(topic):
    prompt = f"""
Generate 10 MCQ questions on {topic}.

Rules:
- Each question must have 4 options
- Options must be short
- Answer must exactly match one option
- Return ONLY JSON array
- Do NOT add explanation

Format:
[
  {{
    "question": "text",
    "options": ["Option A","Option B","Option C","Option D"],
    "answer": "Option A"
  }}
]
"""

    try:
        response = requests.post(OLLAMA_URL, json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False
        })

        if response.status_code != 200:
            print("OLLAMA ERROR:", response.status_code)
            return []

        data = response.json()
        text = data.get("response", "")

        print("RAW RESPONSE:\n", text)

        # Extract JSON safely
        match = re.search(r'\[.*\]', text, re.DOTALL)

        if match:
            try:
                return json.loads(match.group())
            except Exception as e:
                print("JSON PARSE ERROR:", e)

    except Exception as e:
        print("REQUEST ERROR:", e)

    return []


# ================= AI ROADMAP =================
def generate_roadmap(topic, score):
    prompt = f"""
A student scored {score}/10 in {topic} quiz.

Give a short improvement roadmap:
- simple
- practical
- step-by-step

Return plain text only.
"""

    try:
        response = requests.post(OLLAMA_URL, json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False
        })

        if response.status_code != 200:
            return "Error generating roadmap"

        data = response.json()
        return data.get("response", "No roadmap generated")

    except Exception as e:
        print("ROADMAP ERROR:", e)
        return "Error generating roadmap"


# ================= ROUTES =================
@app.route('/')
def home():
    return render_template('index.html')


@app.route('/generate', methods=['POST'])
def generate():
    print("REQUEST RECEIVED")

    data = request.get_json()
    topic = data.get('topic', '').strip()

    print("TOPIC:", topic)

    if not topic:
        return jsonify([])

    quiz = generate_quiz(topic)

    print("QUIZ LENGTH:", len(quiz))

    return jsonify(quiz)


@app.route('/roadmap', methods=['POST'])
def roadmap():
    data = request.get_json()
    topic = data.get('topic', '')
    score = data.get('score', 0)

    result = generate_roadmap(topic, score)

    return jsonify({"roadmap": result})


# ================= RUN =================
if __name__ == '__main__':
    app.run(debug=True)