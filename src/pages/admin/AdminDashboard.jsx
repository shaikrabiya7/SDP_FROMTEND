import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Vote, CheckCircle, TrendingUp, Clock, Activity, Shield } from 'lucide-react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const candidates = [
  { id: '1', name: 'Sarah Johnson', party: 'Progressive Alliance' },
  { id: '2', name: 'Michael Chen', party: 'Unity Party' },
  { id: '3', name: 'David Thompson', party: 'Conservative Union' },
]

const COLORS = ['#1E3A8A', '#3B82F6', '#10B981', '#F59E0B']

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalVotes: 0,
    registeredVoters: 0,
    verifiedVoters: 0,
    voterTurnout: 0,
  })
  const [candidateData, setCandidateData] = useState([])
  const [voteTrendData, setVoteTrendData] = useState([])

  useEffect(() => {
    const updateStats = () => {
      // Get registered users
      const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]')
      const registeredCount = registeredUsers.length

      // Get verified voters
      const verifications = JSON.parse(localStorage.getItem('verifications') || '[]')
      const verifiedCount = verifications.length

      // Get votes
      const votes = JSON.parse(localStorage.getItem('votes') || '[]')
      const totalVotes = votes.length

      // Calculate voter turnout
      const turnout = registeredCount > 0 ? ((totalVotes / registeredCount) * 100).toFixed(1) : 0

      // Count votes by candidate
      const voteCounts = {}
      votes.forEach(vote => {
        voteCounts[vote.candidateId] = (voteCounts[vote.candidateId] || 0) + 1
      })

      const candidateStats = candidates.map(candidate => ({
        name: candidate.name,
        votes: voteCounts[candidate.id] || 0,
        party: candidate.party,
      }))

      // Generate vote trend (last 6 hours)
      const now = new Date()
      const trendData = []
      for (let i = 5; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000)
        const hourVotes = votes.filter(vote => {
          const voteTime = new Date(vote.timestamp)
          return voteTime >= new Date(time.getTime() - 60 * 60 * 1000) && voteTime < time
        }).length
        trendData.push({
          time: time.getHours().toString().padStart(2, '0') + ':00',
          votes: hourVotes,
        })
      }

      setStats({
        totalVotes,
        registeredVoters: registeredCount,
        verifiedVoters: verifiedCount,
        voterTurnout: parseFloat(turnout),
      })
      setCandidateData(candidateStats)
      setVoteTrendData(trendData)
    }

    updateStats()
    const interval = setInterval(updateStats, 5000) // Update every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const statsCards = [
    {
      label: 'Total Votes',
      value: stats.totalVotes.toLocaleString(),
      icon: Vote,
      color: 'text-primary',
    },
    {
      label: 'Registered Voters',
      value: stats.registeredVoters.toLocaleString(),
      icon: Users,
      color: 'text-secondary',
    },
    {
      label: 'Verified Voters',
      value: stats.verifiedVoters.toLocaleString(),
      icon: Shield,
      color: 'text-accent',
    },
    {
      label: 'Voter Turnout',
      value: `${stats.voterTurnout}%`,
      icon: TrendingUp,
      color: 'text-alert',
    },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Admin Dashboard
        </h1>
        <p className="text-text-light">
          Overview of election statistics and system activity.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-text-light text-sm mb-2">{stat.label}</p>
                      <p className={`text-3xl font-heading font-bold ${stat.color} mb-1`}>
                        {stat.value}
                      </p>
                    </div>
                    <Icon className={`h-12 w-12 ${stat.color} opacity-20`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle>Voting Trends</CardTitle>
              <CardDescription>Real-time vote accumulation (last 6 hours)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={voteTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="votes"
                    stroke="#1E3A8A"
                    strokeWidth={2}
                    name="Votes"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Vote Distribution</CardTitle>
              <CardDescription>Votes by candidate</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={candidateData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="votes"
                  >
                    {candidateData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Candidate Performance</CardTitle>
            <CardDescription>Current vote counts by candidate</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={candidateData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip formatter={(value) => value.toLocaleString()} />
                <Legend />
                <Bar dataKey="votes" fill="#1E3A8A" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest system events and activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(() => {
                const votes = JSON.parse(localStorage.getItem('votes') || '[]')
                const verifications = JSON.parse(localStorage.getItem('verifications') || '[]')
                const activities = []

                // Get recent votes
                votes.slice(-5).reverse().forEach(vote => {
                  const time = new Date(vote.timestamp)
                  const minutesAgo = Math.floor((Date.now() - time.getTime()) / 60000)
                  activities.push({
                    action: `Vote submitted for ${vote.candidateName}`,
                    time: minutesAgo < 1 ? 'Just now' : `${minutesAgo} minute${minutesAgo > 1 ? 's' : ''} ago`,
                    type: 'vote',
                  })
                })

                // Get recent verifications
                verifications.slice(-3).reverse().forEach(verification => {
                  const time = new Date(verification.verifiedAt)
                  const minutesAgo = Math.floor((Date.now() - time.getTime()) / 60000)
                  activities.push({
                    action: `Identity verified via ${verification.method === 'aadhaar' ? 'Aadhaar' : 'Voter ID'}`,
                    time: minutesAgo < 1 ? 'Just now' : `${minutesAgo} minute${minutesAgo > 1 ? 's' : ''} ago`,
                    type: 'approval',
                  })
                })

                return activities.slice(0, 5).map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        activity.type === 'vote'
                          ? 'bg-accent'
                          : activity.type === 'approval'
                          ? 'bg-primary'
                          : 'bg-gray-400'
                      }`}
                    />
                    <span className="text-text">{activity.action}</span>
                  </div>
                  <span className="text-text-light text-sm">{activity.time}</span>
                </div>
                ))
              })()}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

