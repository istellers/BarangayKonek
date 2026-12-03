-- BarangayConnect database (MySQL 8 / MariaDB). Every row belongs to ONE barangay (PSGC code),
-- so residents and admins only ever see data from their own barangay.
CREATE TABLE barangays (
  psgc_code CHAR(9) PRIMARY KEY,            -- official PSGC code, e.g. 041025001
  name VARCHAR(120) NOT NULL, city_municipality VARCHAR(120) NOT NULL, province VARCHAR(120) NOT NULL,
  photo_path VARCHAR(255) NULL,             -- login background; NULL = blank background
  residents INT NULL, households INT NULL, purok INT NULL, land_area_km2 DECIMAL(8,2) NULL,
  contact_number VARCHAR(20) NULL, email VARCHAR(120) NULL, office_hours VARCHAR(80) NULL,
  history TEXT NULL, vision TEXT NULL, mission TEXT NULL);
CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, phone CHAR(11) NOT NULL,
  password_hash VARCHAR(100) NOT NULL,      -- BCrypt/Argon2 only, never plain text
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE profiles (
  user_id BIGINT PRIMARY KEY, barangay_code CHAR(9) NOT NULL, first_name VARCHAR(60) NOT NULL, last_name VARCHAR(60) NOT NULL,
  dob DATE NOT NULL, sex ENUM('Male','Female') NOT NULL, civil_status VARCHAR(20) NULL, house_street VARCHAR(160) NOT NULL, photo_path VARCHAR(255) NULL,
  FOREIGN KEY (user_id) REFERENCES users(id), FOREIGN KEY (barangay_code) REFERENCES barangays(psgc_code));
CREATE TABLE user_roles (                   -- an admin ALSO has a 'resident' row, so they can switch views
  user_id BIGINT NOT NULL, role ENUM('resident','admin') NOT NULL, verified_by BIGINT NULL, -- admin must be verified by an existing admin / DILG list
  PRIMARY KEY (user_id, role), FOREIGN KEY (user_id) REFERENCES users(id));
CREATE TABLE officials (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, barangay_code CHAR(9) NOT NULL, full_name VARCHAR(120) NOT NULL,
  position ENUM('Punong Barangay','Barangay Kagawad','Barangay Secretary','Barangay Treasurer','SK Chairperson','SK Kagawad','SK Secretary','SK Treasurer','Mayor','Vice Mayor','Councilor') NOT NULL,
  contact_number VARCHAR(20) NULL, photo_path VARCHAR(255) NULL, term_start DATE NULL, term_end DATE NULL, active BOOLEAN DEFAULT TRUE,
  INDEX (barangay_code), FOREIGN KEY (barangay_code) REFERENCES barangays(psgc_code));
CREATE TABLE announcements (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, barangay_code CHAR(9) NOT NULL, category ENUM('Clean-up Drive','Liga','Health','Meeting','Other') NOT NULL,
  title VARCHAR(160) NOT NULL, message TEXT NOT NULL, event_date DATE NULL, event_time TIME NULL, pinned BOOLEAN DEFAULT FALSE,
  posted_by BIGINT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX (barangay_code, created_at));
CREATE TABLE document_types (id INT AUTO_INCREMENT PRIMARY KEY, barangay_code CHAR(9) NOT NULL, name VARCHAR(80) NOT NULL, fee DECIMAL(8,2) DEFAULT 0);
CREATE TABLE document_requests (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, barangay_code CHAR(9) NOT NULL, resident_id BIGINT NOT NULL, document_type_id INT NOT NULL,
  purpose VARCHAR(200) NOT NULL, print_preference ENUM('office','self') NOT NULL, payment_mode ENUM('No Fee','Cash','GCash') NOT NULL,
  status ENUM('Requested','Approved','Finished','Rejected') DEFAULT 'Requested', reviewed_by BIGINT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX (barangay_code, status), INDEX (resident_id));
CREATE TABLE request_files (id BIGINT AUTO_INCREMENT PRIMARY KEY, request_id BIGINT NOT NULL, label VARCHAR(40) NOT NULL, file_path VARCHAR(255) NOT NULL);
CREATE TABLE complaints (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, barangay_code CHAR(9) NOT NULL, resident_id BIGINT NOT NULL, subject VARCHAR(160) NOT NULL,
  description TEXT NOT NULL, photo_path VARCHAR(255) NULL, status ENUM('Requested','Approved','Finished','Rejected') DEFAULT 'Requested',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX (barangay_code, status), INDEX (resident_id));
CREATE TABLE complaint_replies (id BIGINT AUTO_INCREMENT PRIMARY KEY, complaint_id BIGINT NOT NULL, admin_id BIGINT NOT NULL, message TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE health_profiles (user_id BIGINT PRIMARY KEY, height_cm DECIMAL(5,1), weight_kg DECIMAL(5,1), blood_type VARCHAR(3), emergency_name VARCHAR(120), emergency_phone VARCHAR(20));
CREATE TABLE immunizations (id BIGINT AUTO_INCREMENT PRIMARY KEY, user_id BIGINT NOT NULL, vaccine VARCHAR(80) NOT NULL, date_given DATE NOT NULL, next_dose DATE NULL, status VARCHAR(20) DEFAULT 'Complete');
CREATE TABLE hotlines (id INT AUTO_INCREMENT PRIMARY KEY, barangay_code CHAR(9) NOT NULL, label VARCHAR(60) NOT NULL, number VARCHAR(20) NOT NULL);
