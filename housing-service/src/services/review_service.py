import requests

REVIEW_SERVICE_URL = "http://review-service:3004/reviews"

def get_reviews(housing_id):
    try:
        response = requests.get(f"{REVIEW_SERVICE_URL}/{housing_id}", timeout=3)
        if response.status_code == 200:
            return response.json()
        return []
    except Exception:
        # Tal como no Node, se o serviço estiver em baixo, devolvemos lista vazia
        return []
