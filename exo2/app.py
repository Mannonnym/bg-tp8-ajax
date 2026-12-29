
from flask import Flask, render_template
import json

app = Flask(__name__)

# Liste des personnes à afficher
PERSONS = [
    {"id": 1, "nom": "JOHN", "prenom": "DOE", "points": 15},
    {"id": 2, "nom": "BOB", "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH", "points": 13}
]

# Route principale : afficher la page d'accueil
@app.route("/")
def index():
    return render_template("index.html")

# Route AJAX : retourner les personnes au format JSON
@app.route("/getData")
def getData():

    # Transformer la liste de dictionnaires en JSON
    persons_JSON = json.dumps(PERSONS)

    # Retourner les données JSON
    return persons_JSON

# Démarrage du serveur Flask sur le port 5000
if __name__ == "__main__":
    app.run(port=5000, debug=True)