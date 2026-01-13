from flask import Flask
from src.middleware.auth import auth_middleware
from src.routes.housing_routes import housing_bp
from src.routes.booking_routes import booking_bp

app = Flask(__name__)

# Middleware global (equivalente ao app.use(auth) do Express)
@app.before_request
def apply_auth():
    return auth_middleware()

# Rota pública
@app.get("/")
def root():
    return {"service": "Housing Service", "status": "running"}

# Rotas
app.register_blueprint(housing_bp, url_prefix="/housing")
app.register_blueprint(booking_bp, url_prefix="/bookings")

if __name__ == "__main__":
    print("Housing Service running on port 3002")
    app.run(host="0.0.0.0", port=3002)
