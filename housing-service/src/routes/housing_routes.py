from flask import Blueprint, jsonify, request, g
from src.middleware.roles import require_roles
from src.services.housing_service import (
    list_approved_housings,
    get_housing_details,
    create_housing,
    submit_housing,
    approve_housing,
    reject_housing
)

housing_bp = Blueprint("housing", __name__)

@housing_bp.get("/")
def list_housings():
    """
    List approved housings
    ---
    tags:
      - Housing
    responses:
      200:
        description: List of approved housings
    """
    return jsonify(list_approved_housings())


@housing_bp.get("/<int:housing_id>")
def get_housing(housing_id):
    """
    Get housing details (including reviews)
    ---
    tags:
      - Housing
    parameters:
      - name: housing_id
        in: path
        type: integer
        required: true
    responses:
      200:
        description: Housing details
      404:
        description: Not found
    """
    result = get_housing_details(housing_id)
    if not result:
        return jsonify({"error": "Not found"}), 404
    return jsonify(result)


@housing_bp.post("/")
def create():
    """
    Create housing (AL only)
    ---
    tags:
      - Housing
    security:
      - Bearer: []
    requestBody:
      required: true
      content:
        application/json:
          schema:
            type: object
            properties:
              title: {type: string}
              description: {type: string}
    responses:
      201:
        description: Housing created
      403:
        description: Forbidden
    """
    error = require_roles(["AL"])()
    if error:
        return error

    data = request.json
    data["owner_id"] = g.user["id"]
    return jsonify(create_housing(data)), 201


@housing_bp.post("/<int:housing_id>/submit")
def submit(housing_id):
    """
    Submit housing for approval
    ---
    tags:
      - Housing
    security:
      - Bearer: []
    parameters:
      - name: housing_id
        in: path
        type: integer
        required: true
    responses:
      200:
        description: Housing submitted
    """
    error = require_roles(["AL"])()
    if error:
        return error

    return jsonify(submit_housing(housing_id))


@housing_bp.post("/<int:housing_id>/approve")
def approve(housing_id):
    """
    Approve housing (ADMIN only)
    ---
    tags:
      - Housing
    security:
      - Bearer: []
    parameters:
      - name: housing_id
        in: path
        type: integer
        required: true
    responses:
      200:
        description: Housing approved
    """
    error = require_roles(["ADMIN"])()
    if error:
        return error

    return jsonify(approve_housing(housing_id))


@housing_bp.post("/<int:housing_id>/reject")
def reject(housing_id):
    """
    Reject housing (ADMIN only)
    ---
    tags:
      - Housing
    security:
      - Bearer: []
    parameters:
      - name: housing_id
        in: path
        type: integer
        required: true
    responses:
      200:
        description: Housing rejected
    """
    error = require_roles(["ADMIN"])()
    if error:
        return error

    return jsonify(reject_housing(housing_id))
