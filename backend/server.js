const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
const userRoutes = require('./Controller/user')
app.use('/', userRoutes)

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/landregistry',)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err))

// Start server
const PORT = 5000
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`)
})
