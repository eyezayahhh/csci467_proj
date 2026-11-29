/*
TODO :
    [] show all tables in ui
    [] get customer list -> add rows to database -> show list

associate
    id 
    first_name,
    last_name,
    total_commission,
    
    username?,
    password?,

quote
    status      -- created, finalized, 
*/

CREATE TABLE Customer(
    customer_id INT PRIMARY KEY,
    customer_name VARCHAR(60) NOT NULL,
    street_address VARCHAR(60) NOT NULL,
    contact VARCHAR(60) NOT NULL,
);

CREATE TABLE Associate(
    associate_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    address VARCHAR(255) NOT NULL,

    commission DECIMAL(14,2) NOT NULL DEFAULT 0.00 -- max = $999,999,999,999.99
);

INSERT INTO Associate (name, address)
VALUES ("John Doe", "California");

INSERT INTO Associate (name, address)
VALUES ("Mary Beth", "Nebraska");

UPDATE Associate
SET password_hash = "$2b$10$v/XVs0FI.qNM06u/XFBD6OufMq3NNsFS9/vxgROWhyfn9gz25OP1C"
WHERE associate_id = 1;



CREATE TABLE Quotes(
    quote_id INT PRIMARY KEY,
    associate_id INT NOT NULL,
    status VARCHAR(60) NOT NULL DEFAULT 'created'       -- created, finalized, sanctioned, ordered

    customer_id INT NOT NULL,
    creation_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    email VARCHAR(100) NOT NULL,
    total_amount DECIMAL(11,2) NOT NULL, -- max = $999,999,999.99

    FOREIGN KEY (associate_id) REFERENCES Associate(associate_id),
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
);

CREATE TABLE QuoteItem(
    quote_item_id INT PRIMARY KEY,
    quote_id INT NOT NULL,

    item_name VARCHAR(120) NOT NULL,
    item_cost DECIMAL(11,2) NOT NULL, -- max = $999,999,999.99
    
    FOREIGN KEY (quote_id) REFERENCES Quote(quote_id)
);

CREATE TABLE QuoteSecretNote(
    quote_note_id INT PRIMARY KEY,
    quote_id INT NOT NULL,
    
    note VARCHAR(255) NOT NULL,

    FOREIGN KEY (quote_id) REFERENCES Quote(quote_id)
);

