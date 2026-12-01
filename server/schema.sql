CREATE DATABASE plant_quotes; USE plant_quotes;

CREATE TABLE Associate(
    associate_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    address VARCHAR(255) NOT NULL,
    commission DECIMAL(14,2) NOT NULL DEFAULT 0.00, -- max = $999,999,999,999.99
    
    password_hash VARCHAR(255) NOT NULL
);

-- test associates
INSERT INTO Associate (name, address, password_hash)
VALUES ("John Doe", "California", "$2b$10$EM5pBviVR0egfudh21N8jOZisn476B9EOmz5BL6HmJvCSXj0C8bV2");

INSERT INTO Associate (name, address, password_hash)
VALUES ("Mary Beth", "Illinois", "$2b$10$4mebOKYxTex64LiB8Bd8lOME1fzVtCpF8QPe4fVLqDPx1akAzFpii");

-- TODO : add another test associate

CREATE TABLE Quotes(
    quote_id INT AUTO_INCREMENT PRIMARY KEY,
    associate_id INT NOT NULL,
    status VARCHAR(60) NOT NULL DEFAULT 'created',   -- created, finalized, sanctioned, ordered

    customer_id INT NOT NULL,
    creation_date DATETIME NOT NULL DEFAULT (CURRENT_TIMESTAMP),
    email VARCHAR(100) NOT NULL,
    total_amount DECIMAL(11,2) NOT NULL, -- max = $999,999,999.99

    FOREIGN KEY (associate_id) REFERENCES Associate(associate_id)
);

-- TODO : add quotes for second test associate

-- test quotes
INSERT INTO Quotes (associate_id, customer_id, email, total_amount)
VALUES (1, 17, "test1@email.com", 123456.78);

INSERT INTO Quotes (associate_id, customer_id, email, total_amount)
VALUES (1, 123, "test2@email.com", 654641.45);



CREATE TABLE QuoteItem(
    quote_item_id INT AUTO_INCREMENT PRIMARY KEY,
    quote_id INT NOT NULL,

    item_name VARCHAR(255) NOT NULL,
    item_cost DECIMAL(11,2) NOT NULL, -- max = $999,999,999.99
    
    FOREIGN KEY (quote_id) REFERENCES Quotes(quote_id)
);

-- TODO : add 3 test list items for each quote for each associates

CREATE TABLE QuoteSecretNote(
    quote_note_id INT AUTO_INCREMENT PRIMARY KEY,
    quote_id INT NOT NULL,
    
    note VARCHAR(255) NOT NULL,

    FOREIGN KEY (quote_id) REFERENCES Quote(quote_id)
);

-- TODO : add 3 test secret notes for each quote for each associates