CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(255) NOT NULL,
    lastName VARCHAR(255) NOT NULL,
    companyName VARCHAR(255),
    companyTitle VARCHAR(255),
    country VARCHAR(255)
);

INSERT INTO users (firstName, lastName, companyName, companyTitle, country) VALUES
('Emily', 'Johnson', 'Dooley, Kozey and Cronin', 'Sales Manager', 'United States'),
('Michael', 'Williams', 'Keebler LLC', 'Market Researcher', 'China'),
('Sarah', 'Brown', 'Deckow-Crist', 'Software Engineer', 'Nigeria'),
('James', 'Davis', 'Romaguera-Jacobson', 'Designer', 'United Kingdom'),
('Anthony', 'Miller', 'Robel-Corkery', 'Developer', 'Canada');
