from flask import Flask, render_template

app = Flask(__name__)

PERSONS = [
    {"nom": "JOHN", "prenom": "DOE", "points": 15},
    {"nom": "BOB", "prenom": "CARLTON", "points": 9},
    {"nom": "RAYANE", "prenom": "SMITH", "points": 13}
]

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/getData")
def getData():
    return render_template("data.html", persons=PERSONS)

if __name__ == "__main__":
    app.run(port=5000, debug=True)