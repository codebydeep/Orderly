import express from 'express'
import dotenv from 'dotenv'
import connectDB from './db/db.js'
import todoRouter from './routes/todoRoutes.js'

dotenv.config()

const app = express()

const port = process.env.PORT || 5000

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.use('/api/todos', todoRouter)

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server running on port ${port}`)
    })
})