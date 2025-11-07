import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('election_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = async (email, password, role) => {
    // Mock authentication - in production, this would call an API
    // Demo credentials:
    // Voter: voter@example.com / password
    // Admin: admin@example.com / admin123
    
    // First, check demo credentials
    if (role === 'voter' && email === 'voter@example.com' && password === 'password') {
      const newUser = {
        id: '1',
        name: 'John Doe',
        email: email,
        role: 'voter',
        hasVoted: false,
        isVerified: false, // Demo user not verified
      }
      setUser(newUser)
      localStorage.setItem('election_user', JSON.stringify(newUser))
      return true
    } else if (role === 'admin' && email === 'admin@example.com' && password === 'admin123') {
      const newUser = {
        id: '2',
        name: 'Admin User',
        email: email,
        role: 'admin',
      }
      setUser(newUser)
      localStorage.setItem('election_user', JSON.stringify(newUser))
      return true
    }
    
    // Check registered users from localStorage
    const registeredUsers = localStorage.getItem('registered_users')
    if (registeredUsers) {
      const users = JSON.parse(registeredUsers)
      const foundUser = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && 
        u.password === password && 
        u.role === role
      )
      
      if (foundUser) {
        // Get all user data from registered_users (includes verification and voting status)
        const loginUser = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          role: foundUser.role,
          hasVoted: foundUser.hasVoted || false,
          isVerified: foundUser.isVerified || false,
          voterId: foundUser.voterId,
          phoneNumber: foundUser.phoneNumber,
          verificationMethod: foundUser.verificationMethod,
          verifiedAt: foundUser.verifiedAt,
        }
        setUser(loginUser)
        localStorage.setItem('election_user', JSON.stringify(loginUser))
        return true
      }
    }
    
    return false
  }

  const register = async (name, email, password, role, voterId) => {
    // Mock registration - in production, this would call an API
    // Check if user already exists (in a real app, this would check the database)
    const existingUsers = localStorage.getItem('registered_users')
    const users = existingUsers ? JSON.parse(existingUsers) : []
    
    // Check if email already exists
    if (users.some(u => u.email === email)) {
      return { success: false, error: 'Email already registered' }
    }

    // Check if voterId already exists (for voters)
    if (role === 'voter' && voterId) {
      if (users.some(u => u.voterId === voterId)) {
        return { success: false, error: 'Voter ID already registered' }
      }
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In production, this should be hashed
      role,
      voterId: role === 'voter' ? voterId : undefined,
      hasVoted: false,
      createdAt: new Date().toISOString(),
    }

    // Store in registered users list
    users.push(newUser)
    localStorage.setItem('registered_users', JSON.stringify(users))

    // Also log them in
    const loginUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      hasVoted: false,
    }
    setUser(loginUser)
    localStorage.setItem('election_user', JSON.stringify(loginUser))

    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('election_user')
  }

  const updateUser = (updates) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem('election_user', JSON.stringify(updatedUser))
      
      // Also update in registered_users to persist across logins
      const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]')
      const userIndex = registeredUsers.findIndex(u => u.id === user.id)
      if (userIndex !== -1) {
        registeredUsers[userIndex] = {
          ...registeredUsers[userIndex],
          ...updates,
        }
        localStorage.setItem('registered_users', JSON.stringify(registeredUsers))
      }
    }
  }

  // OTP storage (in production, this would be handled by backend)
  const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()
  }

  const sendOTP = async (phoneNumber) => {
    // ========================================
    // DEMO MODE - MOCK OTP SERVICE
    // ========================================
    // In production, replace this with a real SMS service:
    // 
    // Option 1: Twilio (Recommended)
    //   npm install twilio
    //   const twilio = require('twilio')
    //   const client = twilio(accountSid, authToken)
    //   await client.messages.create({
    //     body: `Your OTP is: ${otp}`,
    //     from: '+1234567890',
    //     to: `+91${phoneNumber}`
    //   })
    //
    // Option 2: AWS SNS
    //   import { SNSClient, PublishCommand } from '@aws-sdk/client-sns'
    //   const sns = new SNSClient({ region: 'us-east-1' })
    //   await sns.send(new PublishCommand({
    //     PhoneNumber: `+91${phoneNumber}`,
    //     Message: `Your OTP is: ${otp}`
    //   }))
    //
    // Option 3: Custom SMS Gateway API
    //   const response = await fetch('YOUR_SMS_API_URL', {
    //     method: 'POST',
    //     body: JSON.stringify({ phone: phoneNumber, otp })
    //   })
    // ========================================
    
    const otp = generateOTP()
    const otpData = {
      phoneNumber,
      otp,
      expiresAt: Date.now() + 300000, // 5 minutes
    }
    localStorage.setItem(`otp_${phoneNumber}`, JSON.stringify(otpData))
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log(`📱 Mock OTP for ${phoneNumber}: ${otp}`) // For development only
    
    // Return OTP for demo purposes (in production, this would NOT be returned)
    // This allows the UI to display it for testing
    // IMPORTANT: Remove 'otp' from return value in production for security
    return { 
      success: true, 
      message: 'OTP sent successfully',
      otp: otp, // ⚠️ DEMO ONLY - Remove in production
    }
  }

  const verifyOTP = async (phoneNumber, otp) => {
    // Mock OTP verification - in production, this would call an API
    const storedOTP = localStorage.getItem(`otp_${phoneNumber}`)
    if (!storedOTP) {
      return { success: false, error: 'OTP expired or not found' }
    }

    const otpData = JSON.parse(storedOTP)
    if (Date.now() > otpData.expiresAt) {
      localStorage.removeItem(`otp_${phoneNumber}`)
      return { success: false, error: 'OTP expired' }
    }

    if (otpData.otp !== otp) {
      return { success: false, error: 'Invalid OTP' }
    }

    // OTP verified, remove it
    localStorage.removeItem(`otp_${phoneNumber}`)
    return { success: true, message: 'OTP verified successfully' }
  }

  const verifyIdentity = async (data) => {
    // Mock identity verification - in production, this would call an API
    const { method, idNumber, phoneNumber, age } = data

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock validation
    if (method === 'aadhaar') {
      if (idNumber.length !== 12 || !/^\d{12}$/.test(idNumber)) {
        return { success: false, error: 'Invalid Aadhaar number' }
      }
      // Mock age check
      if (age && age < 18) {
        return { success: false, error: 'You must be 18 years or older to vote', age }
      }
    } else if (method === 'voter-id') {
      if (idNumber.length !== 10 || !/^[A-Z0-9]{10}$/.test(idNumber)) {
        return { success: false, error: 'Invalid Voter ID' }
      }
    }

    // Mock successful verification
    const verifiedData = {
      name: user?.name || 'Verified User',
      voterId: idNumber,
      phoneNumber,
      verifiedAt: new Date().toISOString(),
      method,
    }

    // Update user with verification status
    if (user) {
      const updatedUser = {
        ...user,
        isVerified: true,
        verificationMethod: method,
        voterId: idNumber,
        phoneNumber,
        verifiedAt: verifiedData.verifiedAt,
      }
      setUser(updatedUser)
      localStorage.setItem('election_user', JSON.stringify(updatedUser))
    }

    // Store verification record
    const verifications = JSON.parse(localStorage.getItem('verifications') || '[]')
    verifications.push(verifiedData)
    localStorage.setItem('verifications', JSON.stringify(verifications))

    // Also update the registered user's verification status
    const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]')
    const userIndex = registeredUsers.findIndex(u => u.id === user.id)
    if (userIndex !== -1) {
      registeredUsers[userIndex] = {
        ...registeredUsers[userIndex],
        isVerified: true,
        verificationMethod: method,
        voterId: idNumber,
        phoneNumber,
        verifiedAt: verifiedData.verifiedAt,
      }
      localStorage.setItem('registered_users', JSON.stringify(registeredUsers))
    }

    return {
      success: true,
      ...verifiedData,
      age: age || null,
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      updateUser,
      sendOTP,
      verifyOTP,
      verifyIdentity,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

