import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, User, Award } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'

const mockCandidates = [
  {
    id: '1',
    name: 'Sarah Johnson',
    party: 'Progressive Alliance',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Dedicated public servant with 15 years of experience in governance.',
    experience: 'Former Mayor, City Council Member',
    achievements: ['Economic Development', 'Healthcare Reform', 'Education'],
  },
  {
    id: '2',
    name: 'Michael Chen',
    party: 'Unity Party',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    bio: 'Innovation-focused leader committed to sustainable development.',
    experience: 'Tech Entrepreneur, Policy Advisor',
    achievements: ['Digital Transformation', 'Climate Action', 'Job Creation'],
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    party: 'Green Future',
    position: 'Vice President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    bio: 'Environmental advocate with a strong record in sustainability.',
    experience: 'Environmental Scientist, Activist',
    achievements: ['Carbon Reduction', 'Renewable Energy', 'Conservation'],
  },
  {
    id: '4',
    name: 'David Thompson',
    party: 'Conservative Union',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    bio: 'Experienced legislator focused on fiscal responsibility.',
    experience: 'State Senator, Business Leader',
    achievements: ['Budget Reform', 'Tax Reduction', 'Infrastructure'],
  },
]

export function Candidates() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCandidate, setSelectedCandidate] = useState(null)

  const filteredCandidates = mockCandidates.filter(
    (candidate) =>
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.party.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.position.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen pt-24 pb-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-text">
            Candidates
          </h1>
          <p className="text-lg text-text-light max-w-2xl mx-auto">
            Meet the candidates running in this election. Learn about their
            backgrounds, policies, and vision for the future.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 max-w-2xl mx-auto"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-light h-5 w-5" />
            <Input
              type="text"
              placeholder="Search by name, party, or position..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-14 text-base"
            />
          </div>
        </motion.div>

        {/* Candidates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCandidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={candidate.photo}
                      alt={candidate.name}
                      className="w-20 h-20 rounded-full border-4 border-primary/20"
                    />
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{candidate.name}</CardTitle>
                      <CardDescription className="text-sm font-semibold text-primary">
                        {candidate.party}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center text-text-light">
                    <Award className="h-4 w-4 mr-2" />
                    <span className="text-sm">{candidate.position}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-text-light mb-4 flex-1">{candidate.bio}</p>
                  <Button
                    onClick={() => setSelectedCandidate(candidate)}
                    className="w-full"
                  >
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredCandidates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-light text-lg">No candidates found matching your search.</p>
          </div>
        )}

        {/* Candidate Detail Modal */}
        <Dialog
          open={!!selectedCandidate}
          onOpenChange={() => setSelectedCandidate(null)}
        >
          {selectedCandidate && (
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={selectedCandidate.photo}
                    alt={selectedCandidate.name}
                    className="w-24 h-24 rounded-full border-4 border-primary/20"
                  />
                  <div>
                    <DialogTitle className="text-2xl">{selectedCandidate.name}</DialogTitle>
                    <DialogDescription className="text-base font-semibold text-primary mt-1">
                      {selectedCandidate.party}
                    </DialogDescription>
                    <div className="flex items-center text-text-light mt-2">
                      <Award className="h-4 w-4 mr-2" />
                      <span>{selectedCandidate.position}</span>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <h3 className="font-heading font-semibold mb-2 flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Biography
                  </h3>
                  <p className="text-text-light">{selectedCandidate.bio}</p>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-2">Experience</h3>
                  <p className="text-text-light">{selectedCandidate.experience}</p>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-2">Key Achievements</h3>
                  <ul className="list-disc list-inside space-y-1 text-text-light">
                    {selectedCandidate.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </div>
  )
}

