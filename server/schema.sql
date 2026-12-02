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
) AUTO_INCREMENT = 1;

INSERT INTO Quotes (associate_id, customer_id, email, total_amount) VALUES
    -- 3 test quotes for john
    (1, 17, "test1@email.com", 123456.78),
    (1, 123, "test2@email.com", 654641.45),
    (1, 65, "test3@email.com", 34287.23),
    -- 3 test quotes for mary
    (2, 23, "test4@email.com", 456312.12),
    (2, 23, "test4@email.com", 895312.37);

CREATE TABLE QuoteItems(
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    quote_id INT NOT NULL,

    item_name VARCHAR(255) NOT NULL,
    item_cost DECIMAL(11,2) NOT NULL, -- max = $999,999,999.99
    
    FOREIGN KEY (quote_id) REFERENCES Quotes(quote_id)
);

INSERT INTO QuoteItems (quote_id, item_name, item_cost) VALUES
    -- quote 1 (John)
    (1, 'Repotting', 45.00),
    (1, 'Potting soil', 18.50),
    (1, 'Pruning', 30.00),
    -- quote 2 (John)
    (2, 'Fertilizer', 12.25),
    (2, 'Pest treatment', 35.00),
    (2, 'Watering system', 70.00),
    -- quote 3 (John)
    (3, 'Plant stand', 25.00),
    (3, 'Grow light', 55.00),
    (3, 'Pruning', 30.00),
    -- quote 4 (Mary)
    (4, 'Large planter', 89.99),
    (4, 'Potting soil', 18.50),
    (4, 'Repotting', 45.00),
    -- quote 5 (Mary)
    (5, 'Root rot treatment', 32.75),
    (5, 'Fertilizer', 12.25),
    (5, 'Moss pole', 15.00);


CREATE TABLE QuoteNotes(
    note_id INT AUTO_INCREMENT PRIMARY KEY,
    quote_id INT NOT NULL,
    
    note VARCHAR(1000) NOT NULL,

    FOREIGN KEY (quote_id) REFERENCES Quotes(quote_id)
);

INSERT INTO QuoteNotes (quote_id, note) VALUES
    -- Quote 1 (John)
    (1, 'Customer is price sensitive, can go down 10% if needed.'),
    (1, 'Prefers morning appointments.'),
    -- Quote 2 (John)
    (2, 'Repeat customer, offer loyalty discount.'),
    (2, 'Owns several large plants, upsell the watering system.'),
    -- Quote 3 (John)
    (3, 'Decision maker is out until next week.'),
    (3, 'Asked about a maintenance plan.'),
    -- Quote 4 (Mary)
    (4, 'Competitor quoted lower, be ready to match.'),
    (4, 'Wants delivery included in the price.'),
    -- Quote 5 (Mary)
    (5, 'Budget is firm, do not exceed original total.'),
    (5, 'Follow up by phone, not email.');

-- TODO : add 3 test secret notes for each quote for each associates