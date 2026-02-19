const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const nodemailer = require('nodemailer');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Configure Nodemailer Transporter
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

// Verify transporter configuration
transporter.verify((error, success) => {
    if (error) {
        console.warn('Nodemailer transporter verification failed. Check your .env credentials.');
        console.error(error);
    } else {
        console.log('Server is ready to send emails');
    }
});

app.get('/', (req, res) => {
    res.json({
        status: 'online',
        message: 'Portfolio backend is running successfully',
        timestamp: new Date().toISOString()
    });
});

// Since the contact form was removed from the UI, we'll keep the endpoint 
// as a reference or for future API integrations, but we've simplified the server.
app.post('/api/contact', (req, res) => {
    res.status(200).json({ message: 'API is active' });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
