from flask import Blueprint, jsonify, request, g
from src.middleware.roles import require_roles
from src.services.booking_service import (
    create_booking,
    get_user_bookings,
    delete_booking,
    get_all_bookings
)

booking_bp = Blueprint("bookings", __name__)

# Create booking (STUDENT)
@booking_bp.post("/")
def create():
    error = require_roles(["STUDENT"])()
    if error:
        return error

    data = request.json
    data["user_id"] = g.user["id"]
    return jsonify(create_booking(data)), 201

# User bookings (STUDENT)
@booking_bp.get("/user")
def user_bookings():
    error = require_roles(["STUDENT"])()
    if error:
        return error

    return jsonify(get_user_bookings(g.user["id"]))

# Cancel booking (STUDENT)
@booking_bp.delete("/<int:booking_id>")
def cancel(booking_id):
    error = require_roles(["STUDENT"])()
    if error:
        return error

    delete_booking(booking_id)
    return "", 204

# Admin view (ADMIN)
@booking_bp.get("/")
def list_all():
    error = require_roles(["ADMIN"])()
    if error:
        return error

    return jsonify(get_all_bookings())
