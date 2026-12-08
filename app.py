
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/profile", methods=["POST"])
def create_profile():
    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid request data"}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image_url = data.get("image_url", "").strip()

    if not name or not bio or not image_url:
        return jsonify({"error": "All fields are required"}), 400

    if len(bio) > 200:
        return jsonify({"error": "Bio must be 200 characters or less"}), 400

    if not image_url.startswith("https://"):
        return jsonify({"error": "Image URL must start with https://"}), 400

    return jsonify({
        "message": "Profile created successfully",
        "profile": {
            "name": name,
            "bio": bio,
            "image_url": image_url
        }
    }), 200

if __name__ == "__main__":
    app.run(debug=True)
