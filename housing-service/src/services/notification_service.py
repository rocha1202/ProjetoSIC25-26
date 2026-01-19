import requests

def send_notification(event_type, payload):
    try:
        requests.post(
            "http://notification-service:3005/events",
            json={"type": event_type, "payload": payload},
            timeout=3
        )
    except Exception:
        pass  # tal como no Node, ignoramos erros
