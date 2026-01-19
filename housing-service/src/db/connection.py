import mysql.connector
import os
from dotenv import load_dotenv

load_dotenv()

def get_connection():
    return mysql.connector.connect(
        host=os.getenv("MYSQL_HOST"),
        user=os.getenv("MYSQL_USER"),
        password=os.getenv("MYSQL_PASSWORD"),
        database=os.getenv("MYSQL_DATABASE"),
        port=int(os.getenv("MYSQL_PORT"))
    )

# Teste manual da ligação
if __name__ == "__main__":
    try:
        conn = get_connection()
        print("Ligação MySQL estabelecida com sucesso.")
        conn.close()
    except Exception as e:
        print("Erro ao ligar ao MySQL:", e)
