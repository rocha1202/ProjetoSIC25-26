from src.services.notification_service import send_notification

# TEMPORARY IN-MEMORY STORAGE (igual ao Node)
bookings = []

def create_booking(data):
    new_id = len(bookings) + 1

    booking = {
        "id": new_id,
        "status": "PENDING",   # ← estado inicial adicionado
        **data
    }

    bookings.append(booking)

    # Enviar evento para notification-service
    send_notification("BOOKING_CREATED", booking)

    return booking

def get_user_bookings(user_id):
    return [b for b in bookings if b["user_id"] == user_id]

def delete_booking(booking_id):
    global bookings
    bookings = [b for b in bookings if b["id"] != booking_id]

def get_all_bookings():
    return bookings
