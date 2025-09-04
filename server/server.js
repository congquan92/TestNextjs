const express = require('express')
require('dotenv').config();   
const db_test = require('./db/user_test.json');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express()
const port = process.env.PORT

// Middleware 
app.use(express.json()); // để parse JSON body o request

// Routes
app.use('/api/users', userRoutes);

//Test
app.get('/',  (req, res) => {
    const data = req.body;
    // console.log(data);
    res.send({
        message: 'data fake json',
        data: db_test
    })
})  

// Middleware xử lý lỗi phải đặt **sau cùng**
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
  // console.log(db);
})
