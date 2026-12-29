
from flask import Flask, request, jsonify, make_response, render_template
import mysql.connector

app = Flask(__name__)

# Connexion à la base de données MySQL
def connexion_bd():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="db_persons",
        port=3306
    )

# 1. ENDPOINT DE CONSULTATION : GET
@app.route('/api/persons', methods=["GET"])
def selectPersons():

    conn = connexion_bd()
    cursor = conn.cursor()

    # Requête SQL SELECT
    cursor.execute("SELECT id, nom, prenom, points FROM PERSON")

    # Préparer les données JSON
    data = cursor.fetchall()
    row_headers = [x[0] for x in cursor.description]

    cursor.close()
    conn.close()

    json_data = []
    for result in data:
        json_data.append(dict(zip(row_headers, result)))

    return make_response(jsonify(json_data), 200)

# 2. ENDPOINT D'INSERTION : POST
@app.route('/api/persons', methods=["POST"])
def insertPerson():

    # Récupération des données du formulaire
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    # Connexion à la BD
    conn = connexion_bd()
    cursor = conn.cursor()

    # Récupérer le maximum des identifiants
    cursor.execute("SELECT MAX(id) FROM PERSON")
    max_ID = cursor.fetchone()[0]

    if max_ID is None:
        new_ID = 1
    else:
        new_ID = max_ID + 1

    # Requête SQL INSERT
    req = """
        INSERT INTO PERSON (id, nom, prenom, points)
        VALUES (%s, %s, %s, %s)
    """

    cursor.execute(req, (new_ID, nom, prenom, points))

    # Confirmer notre requête
    conn.commit()
    cursor.close()
    conn.close()

    # Retourner l'ID de la personne créée
    json_data = {'id': new_ID}

    return make_response(jsonify(json_data), 201)

# 3. ENDPOINT DE MISE À JOUR : PUT
@app.route('/api/persons/<string:id>', methods=["PUT"])
def updatePerson(id):

    # Récupération des données du formulaire
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    # Connexion à la BD
    conn = connexion_bd()
    cursor = conn.cursor()

    # Requête SQL UPDATE
    cursor.execute(
        """
        UPDATE PERSON
        SET nom = %s, prenom = %s, points = %s
        WHERE id = %s
        """,
        (nom, prenom, points, id)
    )

    # Confirmer notre requête
    conn.commit()

    cursor.close()
    conn.close()

    return make_response("Record updated", 200)

# 4. ENDPOINT DE SUPPRESSION : DELETE
@app.route('/api/persons/<string:id>', methods=["DELETE"])

def deletePerson(id):

    # Connexion à la BD
    conn = connexion_bd()
    cursor = conn.cursor()

    # Requête SQL DELETE
    cursor.execute(
        "DELETE FROM PERSON WHERE id = %s",
        (id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return make_response("Record deleted", 204)
@app.route('/')
def index():
    return render_template('index.html')
    
if __name__ == "__main__":
    app.run(port=5000, debug=True)