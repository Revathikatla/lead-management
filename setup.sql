-- SQL SETUP SCRIPT FOR LEAD MANAGEMENT SYSTEM
-- Run these commands in PostgreSQL to set up the database

-- Create the database
CREATE DATABASE leadsdb;

-- Connect to the database (in psql: \c leadsdb)

-- Create the leads table
CREATE TABLE leads (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  source VARCHAR(50),
  status VARCHAR(50) DEFAULT 'Interested',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Create an index on status for faster queries
CREATE INDEX idx_status ON leads(status);

-- Optional: Insert sample data for testing
INSERT INTO leads (name, phone, source, status) VALUES
('John Doe', '9876543210', 'Call', 'Interested'),
('Jane Smith', '9123456789', 'WhatsApp', 'Not Interested'),
('Bob Wilson', '9988776655', 'Field', 'Converted');

-- View the data
SELECT * FROM leads;
