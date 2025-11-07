import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/components/ui/use-toast'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Vote, CheckCircle, AlertCircle, Shield } from 'lucide-react'

const candidates = [
  {
    id: '1',
    name: 'Sarah Johnson',
    party: 'Progressive Alliance',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: '2',
    name: 'Michael Chen',
    party: 'Unity Party',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
  {
    id: '3',
    name: 'David Thompson',
    party: 'Conservative Union',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  },
]

export function VoterVote() {
  const [selectedCandidate, setSelectedCandidate] = useState(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const { toast } = useToast()

  // Check if user is verified
  useEffect(() => {
    if (user && !user.isVerified && !user.hasVoted) {
      toast({
        title: 'Verification Required',
        description: 'Please verify your identity before voting.',
        variant: 'destructive',
      })
      navigate('/voter/verify')
    }
  }, [user, navigate, toast])

  const handleVote = () => {
    if (!selectedCandidate) {
      toast({
        title: 'Selection Required',
        description: 'Please select a candidate before submitting your vote.',
        variant: 'destructive',
      })
      return
    }
    setShowConfirmDialog(true)
  }

  const confirmVote = async () => {
    // Simulate vote submission
    // In a real app, this would call an API
    if (user && selectedCandidate) {
      // Store vote in localStorage
      const votes = JSON.parse(localStorage.getItem('votes') || '[]')
      const voteRecord = {
        userId: user.id,
        candidateId: selectedCandidate,
        candidateName: candidates.find(c => c.id === selectedCandidate)?.name,
        timestamp: new Date().toISOString(),
      }
      votes.push(voteRecord)
      localStorage.setItem('votes', JSON.stringify(votes))

      // Update user's voting status
      updateUser({ hasVoted: true })
      
      toast({
        title: 'Vote Submitted Successfully',
        description: 'Your vote has been recorded. Thank you for participating!',
        variant: 'success',
      })
      
      setShowConfirmDialog(false)
      setTimeout(() => {
        navigate('/voter/dashboard')
      }, 2000)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Cast Your Vote
        </h1>
        <p className="text-text-light">
          Select your preferred candidate. Once submitted, your vote cannot be changed.
        </p>
      </motion.div>

      {!user?.isVerified ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-alert/10 border-alert">
            <CardContent className="pt-6 text-center">
              <Shield className="h-16 w-16 text-alert mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold text-text mb-2">
                Verification Required
              </h2>
              <p className="text-text-light mb-4">
                You must verify your identity before casting your vote. This ensures the security and integrity of the election.
              </p>
              <Button onClick={() => navigate('/voter/verify')}>
                Verify Identity
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : user?.hasVoted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-accent/10 border-accent">
            <CardContent className="pt-6 text-center">
              <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold text-text mb-2">
                You have already voted
              </h2>
              <p className="text-text-light mb-4">
                Your vote has been successfully recorded and cannot be changed.
              </p>
              <Button onClick={() => navigate('/voter/dashboard')}>
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-alert/10 border-alert">
              <CardContent className="pt-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-alert mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-text mb-1">Important Notice</h3>
                    <p className="text-text-light text-sm">
                      Your vote is confidential and secure. Once you submit your vote,
                      it cannot be changed. Please review your selection carefully.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {candidates.map((candidate, index) => (
              <motion.div
                key={candidate.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <Card
                  className={`cursor-pointer transition-all duration-300 ${
                    selectedCandidate === candidate.id
                      ? 'ring-4 ring-primary shadow-xl scale-105'
                      : 'hover:shadow-lg'
                  }`}
                  onClick={() => setSelectedCandidate(candidate.id)}
                >
                  <CardHeader>
                    <div className="text-center">
                      <img
                        src={candidate.photo}
                        alt={candidate.name}
                        className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary/20"
                      />
                      <CardTitle className="text-xl mb-1">{candidate.name}</CardTitle>
                      <CardDescription className="text-sm font-semibold text-primary">
                        {candidate.party}
                      </CardDescription>
                      <p className="text-text-light text-sm mt-1">{candidate.position}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {selectedCandidate === candidate.id && (
                      <div className="flex items-center justify-center text-primary">
                        <CheckCircle className="h-6 w-6 mr-2" />
                        <span className="font-semibold">Selected</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex justify-center"
          >
            <Button
              size="lg"
              onClick={handleVote}
              disabled={!selectedCandidate}
              className="min-w-[200px]"
            >
              <Vote className="h-5 w-5 mr-2" />
              Submit Vote
            </Button>
          </motion.div>

          {/* Confirmation Dialog */}
          <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm Your Vote</DialogTitle>
                <DialogDescription>
                  Are you sure you want to vote for this candidate? This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              {selectedCandidate && (
                <div className="my-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <img
                      src={candidates.find((c) => c.id === selectedCandidate)?.photo}
                      alt="Candidate"
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-text">
                        {candidates.find((c) => c.id === selectedCandidate)?.name}
                      </p>
                      <p className="text-sm text-text-light">
                        {candidates.find((c) => c.id === selectedCandidate)?.party}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <div className="flex justify-end space-x-4">
                <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={confirmVote}>Confirm Vote</Button>
              </div>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  )
}

