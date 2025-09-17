from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import google.generativeai as genai

# Load .env file
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-1.5-flash")

@app.route("/generate_comment", methods=["POST"])
def generate_comment():
    data = request.json
    post_text = data.get("text", "")
    tone = data.get("tone", "Professional")

    prompt = f"Write a {tone.lower()} and concise (1–2 sentences) comment in response to this LinkedIn post:\n\n{post_text}"

    try:
        response = model.generate_content(prompt)
        comment = response.text.strip()
        return jsonify({"comment": comment})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5000, debug=True)
