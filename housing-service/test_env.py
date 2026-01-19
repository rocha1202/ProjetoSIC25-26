from dotenv import load_dotenv
import os

load_dotenv()

print("MYSQL_HOST =", os.getenv("MYSQL_HOST"))
