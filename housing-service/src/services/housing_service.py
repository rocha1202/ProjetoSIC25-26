from src.db.connection import get_connection
from src.services.review_service import get_reviews

def list_approved_housings():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM housings WHERE status = 'APPROVED'")
    result = cursor.fetchall()

    cursor.close()
    conn.close()
    return result


def get_housing_details(housing_id):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM housings WHERE id = %s", (housing_id,))
    housing = cursor.fetchone()

    cursor.close()
    conn.close()

    if not housing:
        return None

    # reviews vêm do review-service
    housing["reviews"] = get_reviews(housing_id)

    return housing


def create_housing(data):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
        INSERT INTO housings (owner_id, title, description, status)
        VALUES (%s, %s, %s, 'DRAFT')
    """

    cursor.execute(query, (
        data["owner_id"],
        data["title"],
        data.get("description", "")
    ))

    conn.commit()
    new_id = cursor.lastrowid

    cursor.execute("SELECT * FROM housings WHERE id = %s", (new_id,))
    housing = cursor.fetchone()

    cursor.close()
    conn.close()

    return housing


def submit_housing(housing_id):
    return _update_status(housing_id, "PENDING")


def approve_housing(housing_id):
    return _update_status(housing_id, "APPROVED")


def reject_housing(housing_id):
    return _update_status(housing_id, "REJECTED")


def _update_status(housing_id, status):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "UPDATE housings SET status = %s WHERE id = %s",
        (status, housing_id)
    )
    conn.commit()

    cursor.execute("SELECT * FROM housings WHERE id = %s", (housing_id,))
    updated = cursor.fetchone()

    cursor.close()
    conn.close()

    return updated
