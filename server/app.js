const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, '../public')));


const messagesFile = path.join(__dirname, 'messages.json');
const ordersFile = path.join(__dirname, 'orders.json');


const readData = (file) => {
    try {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch {
        return [];
    }
};

const writeData = (file, data) => {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
};



app.post('/api/reserve', (req, res) => {
    const newMsg = req.body;
    const messages = readData(messagesFile);

    messages.push(newMsg);
    writeData(messagesFile, messages);

    console.log(`New Reservation from: ${newMsg.name}`);
    res.json({ message: "Reservation and message sent successfully!" });
});


app.get('/api/messages', (req, res) => {
    res.json(readData(messagesFile));
});



app.post('/api/order', (req, res) => {
    const newOrder = req.body;
    const orders = readData(ordersFile);

    orders.push(newOrder);
    writeData(ordersFile, orders);

    console.log(`New Order received with Total: $${newOrder.total}`);
    res.json({ message: "Order placed successfully!" });
});


app.get('/api/orders', (req, res) => {
    res.json(readData(ordersFile));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});