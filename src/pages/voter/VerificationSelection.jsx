import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Shield, Lock } from 'lucide-react'

export function VerificationSelection() {
  const navigate = useNavigate()

  const handleVerificationMethod = (method) => {
    navigate(`/voter/verify/${method}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-heading font-bold text-text mb-3">
            Verify Your Identity Before Voting
          </h1>
          <p className="text-xl text-text-light">
            For your security, please verify your voter credentials.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Aadhaar Verification Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card
              className="cursor-pointer hover:scale-105 transition-all duration-300 rounded-2xl bg-white p-6 shadow-md border-2 border-transparent hover:border-primary"
              onClick={() => handleVerificationMethod('aadhaar')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <CreditCard className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl font-heading mb-2">
                  Verify via Aadhaar
                </CardTitle>
                <CardDescription className="text-base">
                  Verify your identity using your 12-digit Aadhaar number
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-text-light space-y-2 mb-6">
                  <li className="flex items-center">
                    <span className="text-primary mr-2">✓</span>
                    Age verification (18+)
                  </li>
                  <li className="flex items-center">
                    <span className="text-primary mr-2">✓</span>
                    OTP verification via mobile
                  </li>
                  <li className="flex items-center">
                    <span className="text-primary mr-2">✓</span>
                    Secure and encrypted
                  </li>
                </ul>
                <Button className="w-full" size="lg">
                  Continue with Aadhaar
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Voter ID Verification Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card
              className="cursor-pointer hover:scale-105 transition-all duration-300 rounded-2xl bg-white p-6 shadow-md border-2 border-transparent hover:border-primary"
              onClick={() => handleVerificationMethod('voter-id')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl font-heading mb-2">
                  Verify via Voter ID
                </CardTitle>
                <CardDescription className="text-base">
                  Verify your identity using your 10-character Voter ID
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-text-light space-y-2 mb-6">
                  <li className="flex items-center">
                    <span className="text-primary mr-2">✓</span>
                    Quick verification process
                  </li>
                  <li className="flex items-center">
                    <span className="text-primary mr-2">✓</span>
                    OTP verification via mobile
                  </li>
                  <li className="flex items-center">
                    <span className="text-primary mr-2">✓</span>
                    Secure and encrypted
                  </li>
                </ul>
                <Button className="w-full" size="lg">
                  Continue with Voter ID
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Security Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-primary/20"
        >
          <div className="flex items-center justify-center space-x-3">
            <Lock className="h-5 w-5 text-primary" />
            <p className="text-sm text-text-light text-center">
              Your data is encrypted and used only for verification. We never share your personal information.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

