import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Shield, ArrowRight } from 'lucide-react'

export function VerificationSuccess() {
  const navigate = useNavigate()
  const location = useLocation()
  const { name, voterId, method } = location.state || {}

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-100 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <Card className="bg-white shadow-xl rounded-2xl p-8 text-center border-2 border-emerald-200">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mb-6"
          >
            <div className="mx-auto w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-16 w-16 text-emerald-600" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-heading font-bold text-text mb-4"
          >
            Verification Successful!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-text-light mb-8"
          >
            Your identity has been successfully verified. You can now cast your vote securely.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-8"
          >
            <div className="space-y-3 text-left">
              <div className="flex items-center justify-between">
                <span className="text-text-light font-medium">Name:</span>
                <span className="text-text font-semibold">{name || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-light font-medium">Voter ID:</span>
                <span className="text-text font-semibold font-mono">{voterId || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-light font-medium">Status:</span>
                <span className="flex items-center text-emerald-600 font-semibold">
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  Verified
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-light font-medium">Verification Method:</span>
                <span className="text-text font-semibold capitalize">
                  {method === 'aadhaar' ? 'Aadhaar' : 'Voter ID'}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              size="lg"
              onClick={() => navigate('/voter/vote')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg transition min-w-[200px]"
            >
              Proceed to Voting
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 flex items-center justify-center space-x-2 text-sm text-text-light"
          >
            <Shield className="h-4 w-4 text-emerald-600" />
            <span>Your verification is secure and encrypted</span>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  )
}

