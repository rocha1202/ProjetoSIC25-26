from flask import g, jsonify

def require_roles(allowed_roles):
    def wrapper():
        user = getattr(g, "user", None)
        if not user or user.get("role") not in allowed_roles:
            return jsonify({"error": "Forbidden"}), 403
        return None
    return wrapper
