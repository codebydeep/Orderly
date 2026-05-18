import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
import Todo from './src/models/Todo.js'

const run = async () => {
  try {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI
    console.log('Using URI:', uri)
    if (!uri) throw new Error('MONGO_URI not set')
    await mongoose.connect(uri)
    console.log('MongoDB connected (smoke test)')

    const todo = await Todo.create({ title: 'Smoke test', description: 'Temporary' })
    console.log('Created todo id:', todo._id.toString())

    const found = await Todo.findById(todo._id)
    console.log('Found todo title:', found.title)

    await Todo.findByIdAndDelete(todo._id)
    console.log('Deleted test todo')

    await mongoose.disconnect()
    console.log('Disconnected, test complete')
  } catch (err) {
    console.error('Smoke test failed:', err)
    process.exitCode = 1
  }
}

run()
