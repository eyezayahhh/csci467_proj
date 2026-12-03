CREATE DATABASE IF NOT EXISTS plant_quotes;
CREATE USER IF NOT EXISTS 'app'@'localhost' IDENTIFIED BY 'dev';
ALTER USER 'app'@'localhost' IDENTIFIED BY 'dev';
GRANT ALL PRIVILEGES ON plant_quotes.* TO 'app'@'localhost';