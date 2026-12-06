CREATE DATABASE IF NOT EXISTS plant_quotes;

USE plant_quotes;

DROP TABLE IF EXISTS QuoteItems;
DROP TABLE IF EXISTS QuoteNotes;
DROP TABLE IF EXISTS Quotes;
DROP TABLE IF EXISTS Associate;

CREATE TABLE Associate(
    associate_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    address VARCHAR(255),
    commission DECIMAL(14,2) NOT NULL DEFAULT 0.00, -- max = $999,999,999,999.99
    
    password_hash VARCHAR(255) NOT NULL
) AUTO_INCREMENT = 1;

CREATE TABLE Quotes(
    quote_id INT AUTO_INCREMENT PRIMARY KEY,
    associate_id INT NOT NULL,
    status VARCHAR(60) NOT NULL DEFAULT 'created',   -- created, finalized, sanctioned, ordered

    customer_id INT NOT NULL,
    creation_date DATETIME NOT NULL DEFAULT (CURRENT_TIMESTAMP),
    email VARCHAR(100) NOT NULL,
    total_amount DECIMAL(11,2) NOT NULL, -- max = $999,999,999.99

    proccess_date DATE,
    commission DECIMAL(5,2),

    FOREIGN KEY (associate_id) REFERENCES Associate(associate_id) ON DELETE CASCADE
) AUTO_INCREMENT = 1;

CREATE TABLE QuoteItems(
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    quote_id INT NOT NULL,

    item_name VARCHAR(255) NOT NULL,
    item_cost DECIMAL(11,2) NOT NULL, -- max = $999,999,999.99
    
    FOREIGN KEY (quote_id) REFERENCES Quotes(quote_id) ON DELETE CASCADE
) AUTO_INCREMENT = 1;

CREATE TABLE QuoteNotes(
    note_id INT AUTO_INCREMENT PRIMARY KEY,
    quote_id INT NOT NULL,
    
    note VARCHAR(1000) NOT NULL,

    FOREIGN KEY (quote_id) REFERENCES Quotes(quote_id) ON DELETE CASCADE
) AUTO_INCREMENT = 1;