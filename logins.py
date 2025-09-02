from flask import Flask, request, jsonify, render_template, session, redirect
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = "supersecretkey"

# Database setup
def get_db_connection():
    return mysql.connector.connect (
        host="localhost",
        user="pap",
        password="1234",
        database="userdb"
    )

# Serve login/register page
@app.route("/")
def index():
    return render_template("login.html")

# Serve dashboard
@app.route("/frontend/dashboard.jsx")
def dashboard():
    if "username" not in session:
        return redirect("/")  # block access if not logged in
    return render_template("dashboard.jsx", username=session["username"])

# API: Register
@app.route("/api/register", methods=["POST"])
def register():
    data = request.json
    fullname = data.get("fullname")
    username = data.get("username")
    password = generate_password_hash(data.get("password"))

    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("INSERT INTO users (fullname, username, password) VALUES (%s, %s, %s)", (fullname, username, password))
        conn.commit()
        session["username"] = username  # auto-login after register
        return jsonify({"success": True, "message": "Registration successful"})
    except mysql.connector.IntegrityError:
        return jsonify({"success": False, "message": "Username already exists"})
    finally:
        cursor.close()
        conn.close()

# API: Login
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT password FROM users WHERE username=%s", (username,))
    user = cursor.fetchone()
    cursor.close()
    conn.close()

    if user and check_password_hash(user[0], password):
        session["username"] = username
        return jsonify({"success": True, "message": "Login successful"})
    return jsonify({"success": False, "message": "Invalid username or password"})

# API: Logout
@app.route("/api/logout", methods=["POST"])
def logout():
    session.pop("username", None)
    return jsonify({"success": True, "message": "Logged out"})

# API: Session check
@app.route("/api/session")
def check_session():
    if "username" in session:
        return jsonify({"logged_in": True, "username": session["username"]})
    return jsonify({"logged_in": False})

if __name__ == "__main__":
    app.run(debug=True)
