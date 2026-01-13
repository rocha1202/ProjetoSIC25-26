CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    housing_id INT NOT NULL,
    user_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (housing_id) REFERENCES housings(id)
);
