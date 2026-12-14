
from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import os

app = Flask(__name__)

FRONTEND_ORIGIN = os.environ.get(
    "FRONTEND_ORIGIN",
    "https://carlito7021.github.io"
)

CORS(app, origins=[FRONTEND_ORIGIN])

DB_PATH = os.environ.get(
    "DB_PATH",
    "downloads.db"
)


def conectar():
    return sqlite3.connect(DB_PATH)


def iniciar_banco():
    with conectar() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS downloads (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)


@app.route("/api/stats", methods=["GET"])
def estatisticas():

    with conectar() as conn:
        total = conn.execute(
            "SELECT COUNT(*) FROM downloads"
        ).fetchone()[0]

        hoje = conn.execute("""
            SELECT COUNT(*) FROM downloads
            WHERE DATE(created_at) = DATE('now')
        """).fetchone()[0]

    return jsonify({
        "total_downloads": total,
        "downloads_today": hoje
    })


@app.route("/api/download", methods=["POST"])
def registrar_download():

    with conectar() as conn:
        conn.execute(
            "INSERT INTO downloads DEFAULT VALUES"
        )

    return jsonify({
        "success": True,
        "message": "Download click registered"
    }), 201


@app.route("/")
def home():
    return "Project Eternal API Online"


iniciar_banco()

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000))
    )
