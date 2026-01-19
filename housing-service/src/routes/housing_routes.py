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

# List approved housings
@housing_bp.get("/")
def list_housings():
    return jsonify(list_approved_housings())

# Get housing details + reviews
@housing_bp.get("/<int:housing_id>")
def get_housing(housing_id):
    result = get_housing_details(housing_id)
    if not result:
        return jsonify({"error": "Not found"}), 404
    return jsonify(result)

# Create housing (role AL)
@housing_bp.post("/")
def create():
    error = require_roles(["AL"])()
    if error:
        return error

    data = request.json
    data["owner_id"] = g.user["id"]
    return jsonify(create_housing(data)), 201

# Submit for approval
@housing_bp.post("/<int:housing_id>/submit")
def submit(housing_id):
    error = require_roles(["AL"])()
    if error:
        return error

    return jsonify(submit_housing(housing_id))

# Approve
@housing_bp.post("/<int:housing_id>/approve")
def approve(housing_id):
    error = require_roles(["ADMIN"])()
    if error:
        return error

    return jsonify(approve_housing(housing_id))

# Reject
@housing_bp.post("/<int:housing_id>/reject")
def reject(housing_id):
    error = require_roles(["ADMIN"])()
    if error:
        return error

    return jsonify(reject_housing(housing_id))
