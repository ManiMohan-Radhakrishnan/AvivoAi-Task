require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'avivo@123',
    database: process.env.DB_NAME || 'avivo_task',
    multipleStatements: true
});


// I will add a connection check.
db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err.message);

    } else {
        console.log('Connected to MySQL database.');
    }
});

// endpoint: GET /users
app.get('/users', (req, res) => {
    const query = 'SELECT * FROM users';

    // Safety check for DB connection
    if (db.state === 'disconnected') {

        // If generic error, return 500.
        return res.status(500).json({ error: 'Database not connected' });
    }

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching users:', err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }

        //  ui expects: { id, firstName, lastName, company: {name, title}, address: {country} }
        const formattedUsers = results.map(user => ({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            company: {
                name: user.companyName,
                title: user.companyTitle
            },
            address: {
                country: user.country
            }
        }));

        res.json({ users: formattedUsers });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
