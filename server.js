// include the required packages
const express = require('express');
const mysql = require('mysql2/promise');
require('dotenv').config();
const port = 3000;

// database config info
const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 100,
    queueLimit: 0,
};

// initialize express app
const app = express();
// helps to read JSON
app.use(express.json());

// start server
app.listen(port, () => {
    console.log(`Server is running on port:`, port);
});

// example route: get all cars
app.get('/allcars', async (req, res) => {
    try {
        let connection = await mysql.createConnection(dbConfig);
        const[rows] = await connection.execute('SELECT * FROM defaultdb.cars');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error for allcars'});
    }
});

// example route: create a new car
app.post('/addcar', async (req, res) => {
    const { car_name, car_pic } = req.body;
    try {
        let connection = await mysql.createConnection(dbConfig);
        await connection.execute('INSERT INTO cars (car_name, car_pic) VALUES (?, ?)', [car_name, car_pic]);
        res.status(201).json({messgae: 'car '+car_name+' added successfully'});
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error - could not add car ' +car_name});
    }
});
