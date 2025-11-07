import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Award } from 'lucide-react'
import { useState } from 'react'

const candidates = [
  {
    id: '1',
    name: 'Sarah Johnson',
    party: 'Progressive Alliance',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Dedicated public servant with 15 years of experience in governance.',
  },
  {
    id: '2',
    name: 'Michael Chen',
    party: 'Unity Party',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    bio: 'Innovation-focused leader committed to sustainable development.',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    party: 'Green Future',
    position: 'Vice President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    bio: 'Environmental advocate with a strong record in sustainability.',
  },
  {
    id: '4',
    name: 'David Thompson',
    party: 'Conservative Union',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    bio: 'Experienced legislator focused on fiscal responsibility.',
  },
]

export function VoterCandidates() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCandidates = candidates.filter(
    (candidate) =>
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.party.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Candidates
        </h1>
        <p className="text-text-light">
          Review all candidates running in this election.
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-light h-5 w-5" />
          <Input
            type="text"
            placeholder="Search candidates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12"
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
            <Card className="h-full hover:shadow-xl transition-shadow">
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
              <CardContent>
                <p className="text-text-light text-sm">{candidate.bio}</p>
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
    </div>
  )
}

