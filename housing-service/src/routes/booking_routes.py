from flask import Blueprint, jsonify, request, g
from src.middleware.roles import require_roles
from src.services.booking_service import (
    create_booking,
    get_user_bookings,
    delete_booking,
    get_all_bookings
)

booking_bp = Blueprint("bookings", __name__)

@booking_bp.post("/")
def create():
    """
    Create booking (STUDENT only)
    ---
    tags:
      - Bookings
    security:
      - Bearer: []
    requestBody:
      required: true
      content:
        application/json:
          schema:
            type: object
            properties:
              housing_id: {type: integer}
              start_date: {type: string}
              end_date: {type: string}
    responses:
      201:
        description: Booking created
    """
    error = require_roles(["STUDENT"])()
    if error:
        return error

    data = request.json
    data["user_id"] = g.user["id"]
    return jsonify(create_booking(data)), 201


@booking_bp.get("/user")
def user_bookings():
    """
    Get bookings for logged-in student
    ---
    tags:
      - Bookings
    security:
      - Bearer: []
    responses:
      200:
        description: List of user bookings
    """
    error = require_roles(["STUDENT"])()
    if error:
        return error

    return jsonify(get_user_bookings(g.user["id"]))


@booking_bp.delete("/<int:booking_id>")
def cancel(booking_id):
    """
    Cancel booking (STUDENT only)
    ---
    tags:
      - Bookings
    security:
      - Bearer: []
    parameters:
      - name: booking_id
        in: path
        type: integer
        required: true
    responses:
      204:
        description: Booking cancelled
    """
    error = require_roles(["STUDENT"])()
    if error:
        return error

    delete_booking(booking_id)
    return "", 204


@booking_bp.get("/")
def list_all():
    """
    List all bookings (ADMIN only)
    ---
    tags:
      - Bookings
    security:
      - Bearer: []
    responses:
      200:
        description: List of all bookings
    """
    error = require_roles(["ADMIN"])()
    if error:
        return error

    return jsonify(get_all_bookings())
