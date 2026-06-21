INSERT INTO users (name, email, password, role, created_at) VALUES
('Admin User', 'admin@example.com', '$2a$10$7Qm8Y9jv1i4ZsTz6ZZ3ZsOX3v8q4Pj/0uqk37G8UO9Y3u8I9T1Vn2', 'ADMIN', NOW());

INSERT INTO doctors (name, specialization, experience, phone, email, qualification, consultation_fee) VALUES
('Dr. Amanda Lee', 'Cardiology', 12, '555-0100', 'amanda.lee@example.com', 'MD Cardiology', 150.0),
('Dr. Brian Patel', 'Dermatology', 8, '555-0111', 'brian.patel@example.com', 'MD Dermatology', 120.0),
('Dr. Carol Evans', 'Pediatrics', 15, '555-0122', 'carol.evans@example.com', 'MD Pediatrics', 130.0),
('Dr. Daniel Kim', 'Orthopedics', 10, '555-0133', 'daniel.kim@example.com', 'MD Orthopedics', 140.0),
('Dr. Emily Lopez', 'Neurology', 9, '555-0144', 'emily.lopez@example.com', 'MD Neurology', 160.0);

INSERT INTO patients (name, gender, age, phone, address, email) VALUES
('John Smith', 'Male', 32, '555-0200', '123 Maple Street', 'john.smith@example.com'),
('Sarah Johnson', 'Female', 28, '555-0201', '456 Oak Avenue', 'sarah.johnson@example.com'),
('Michael Brown', 'Male', 45, '555-0202', '789 Pine Road', 'michael.brown@example.com'),
('Laura Garcia', 'Female', 38, '555-0203', '101 Elm Street', 'laura.garcia@example.com'),
('David Martinez', 'Male', 50, '555-0204', '202 Cedar Lane', 'david.martinez@example.com'),
('Jessica Wilson', 'Female', 24, '555-0205', '303 Birch Boulevard', 'jessica.wilson@example.com'),
('James Anderson', 'Male', 47, '555-0206', '404 Spruce Drive', 'james.anderson@example.com'),
('Michelle Taylor', 'Female', 35, '555-0207', '505 Walnut Avenue', 'michelle.taylor@example.com'),
('Christopher Thomas', 'Male', 29, '555-0208', '606 Cherry Court', 'christopher.thomas@example.com'),
('Amanda White', 'Female', 41, '555-0209', '707 Aspen Road', 'amanda.white@example.com');

INSERT INTO doctor_slots (doctor_id, available_date, start_time, end_time, status) VALUES
(1, '2026-07-01', '09:00:00', '09:30:00', 'AVAILABLE'),
(1, '2026-07-01', '10:00:00', '10:30:00', 'AVAILABLE'),
(1, '2026-07-02', '11:00:00', '11:30:00', 'AVAILABLE'),
(2, '2026-07-01', '09:30:00', '10:00:00', 'AVAILABLE'),
(2, '2026-07-02', '10:30:00', '11:00:00', 'AVAILABLE'),
(3, '2026-07-01', '13:00:00', '13:30:00', 'AVAILABLE'),
(3, '2026-07-02', '14:00:00', '14:30:00', 'AVAILABLE'),
(4, '2026-07-01', '15:00:00', '15:30:00', 'AVAILABLE'),
(4, '2026-07-02', '16:00:00', '16:30:00', 'AVAILABLE'),
(5, '2026-07-01', '09:00:00', '09:30:00', 'AVAILABLE'),
(5, '2026-07-02', '10:00:00', '10:30:00', 'AVAILABLE'),
(1, '2026-07-03', '14:00:00', '14:30:00', 'AVAILABLE'),
(2, '2026-07-03', '15:00:00', '15:30:00', 'AVAILABLE'),
(3, '2026-07-03', '11:30:00', '12:00:00', 'AVAILABLE'),
(4, '2026-07-03', '12:30:00', '13:00:00', 'AVAILABLE'),
(5, '2026-07-03', '13:30:00', '14:00:00', 'AVAILABLE'),
(1, '2026-07-04', '09:00:00', '09:30:00', 'AVAILABLE'),
(2, '2026-07-04', '10:30:00', '11:00:00', 'AVAILABLE'),
(3, '2026-07-04', '14:00:00', '14:30:00', 'AVAILABLE'),
(4, '2026-07-04', '15:00:00', '15:30:00', 'AVAILABLE');
