import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { XCircle, AlertCircle, RotateCcw, HelpCircle } from 'lucide-react'

export function VerificationFailed() {
  const navigate = useNavigate()
  const location = useLocation()
  const { reason } = location.state || {}

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <Card className="bg-white shadow-xl rounded-2xl p-8 text-center border-2 border-red-200">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mb-6"
          >
            <div className="mx-auto w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
              <XCircle className="h-16 w-16 text-red-600" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-heading font-bold text-text mb-4"
          >
            Verification Failed
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8"
          >
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-6 w-6 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="text-left">
                <p className="font-semibold text-text mb-2">Reason:</p>
                <p className="text-text-light">
                  {reason || 'Invalid credentials or details mismatch. Please verify your information and try again.'}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/voter/verify')}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition"
              >
                <RotateCcw className="h-5 w-5 mr-2" />
                Try Again
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/contact')}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg transition"
              >
                <HelpCircle className="h-5 w-5 mr-2" />
                Contact Support
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-sm text-text-light"
          >
            <p className="mb-2">Common issues:</p>
            <ul className="list-disc list-inside space-y-1 text-left max-w-md mx-auto">
              <li>Incorrect ID number or format</li>
              <li>Age requirement not met (must be 18+)</li>
              <li>ID not registered in the system</li>
              <li>OTP verification failed</li>
            </ul>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  )
}

