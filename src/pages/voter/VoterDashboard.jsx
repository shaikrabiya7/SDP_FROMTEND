import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { Link } from 'react-router-dom'
import { Vote, CheckCircle, Shield, AlertCircle, Users } from 'lucide-react'

export function VoterDashboard() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Welcome, {user?.name}!
        </h1>
        <p className="text-text-light">View candidates and cast your vote securely.</p>
      </motion.div>

      {/* Verification Alert */}
      {!user?.isVerified && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-alert/10 border-alert border-2">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <AlertCircle className="h-8 w-8 text-alert mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-xl font-heading font-bold text-text mb-2">
                    Verification Required
                  </h3>
                  <p className="text-text-light mb-4">
                    You must verify your identity before you can cast your vote. This ensures the security and integrity of the election.
                  </p>
                  <Link to="/voter/verify">
                    <Button className="bg-alert hover:bg-alert-dark">
                      <Shield className="h-4 w-4 mr-2" />
                      Verify Identity Now
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Voting Status Card */}
      {user?.hasVoted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-accent/10 border-accent">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center space-x-3">
                <CheckCircle className="h-8 w-8 text-accent" />
                <div className="text-center">
                  <p className="text-xl font-heading font-bold text-text mb-1">
                    Your vote has been recorded
                  </p>
                  <p className="text-text-light">
                    Thank you for participating in the election!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Vote Now Card */}
      {!user?.hasVoted && user?.isVerified && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="bg-gradient-to-r from-primary to-secondary text-white border-0">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-heading font-bold mb-2">
                    Ready to Cast Your Vote?
                  </h3>
                  <p className="text-blue-100 mb-4">
                    Review the candidates and submit your vote securely.
                  </p>
                  <div className="flex gap-4">
                    <Link to="/voter/candidates">
                      <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white/20">
                        <Users className="h-5 w-5 mr-2" />
                        View Candidates
                      </Button>
                    </Link>
                    <Link to="/voter/vote">
                      <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                        <Vote className="h-5 w-5 mr-2" />
                        Vote Now
                      </Button>
                    </Link>
                  </div>
                </div>
                <Vote className="h-24 w-24 opacity-20 hidden md:block" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* View Candidates Card (only when not verified) */}
      {!user?.isVerified && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-heading font-bold text-text mb-2">
                    Explore Candidates
                  </h3>
                  <p className="text-text-light mb-4">
                    Learn about the candidates and their policies. Verify your identity to vote.
                  </p>
                  <Link to="/voter/candidates">
                    <Button variant="outline">
                      <Users className="h-4 w-4 mr-2" />
                      View All Candidates
                    </Button>
                  </Link>
                </div>
                <Users className="h-16 w-16 text-primary/20 hidden md:block" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

