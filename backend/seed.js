import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import User from './models/User.js'
import connectDB from './configs/db.js'

const seedAdminUser = async () => {
  try {
    await connectDB()
    
    const username = 'admin'
    const password = 'admin123'
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ username })
    if (existingAdmin) {
      console.log('Admin user already exists')
      process.exit(0)
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)
    
    // Create admin user
    const admin = new User({
      username,
      password: hashedPassword,
      role: 'admin'
    })
    
    await admin.save()
    console.log('Admin user created successfully')
    console.log('Username: admin')
    console.log('Password: admin123')
    
    process.exit(0)
  } catch (error) {
    console.error('Error seeding admin user:', error)
    process.exit(1)
  }
}

seedAdminUser()
