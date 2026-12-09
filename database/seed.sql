USE plant_quotes;

-- reset database
DELETE FROM QuoteNotes WHERE quote_id > 0;
DELETE FROM QuoteItems WHERE quote_id > 0;
DELETE FROM Associate WHERE associate_id > 0;

-- test associates
INSERT INTO Associate (associate_id, name, address, password_hash)
VALUES (1, "John Doe", "California", "$2b$10$EM5pBviVR0egfudh21N8jOZisn476B9EOmz5BL6HmJvCSXj0C8bV2");

INSERT INTO Associate (associate_id, name, address, password_hash)
VALUES (2, "Mary Beth", "Illinois", "$2b$10$4mebOKYxTex64LiB8Bd8lOME1fzVtCpF8QPe4fVLqDPx1akAzFpii");

-- test quotes
INSERT INTO Quotes (quote_id, associate_id, customer_id, email, total_amount, status) VALUES
    -- 3 test quotes for john
    (1, 1, 17, "test1@email.com", 93.50, 'sanctioned'),
    (2, 1, 123, "test2@email.com", 117.25, 'created'),
    (3, 1, 65, "test3@email.com", 110.00, 'submitted'),
    -- 2 test quotes for mary
    (4, 2, 23, "test4@email.com", 153.49, 'submitted'),
    (5, 2, 23, "test5@email.com", 60.00, 'sanctioned');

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