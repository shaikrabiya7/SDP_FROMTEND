import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Download, TrendingUp } from 'lucide-react'

const candidateData = [
  { name: 'Sarah Johnson', votes: 452300, party: 'Progressive Alliance', change: '+5.2%' },
  { name: 'Michael Chen', votes: 389200, party: 'Unity Party', change: '+3.8%' },
  { name: 'David Thompson', votes: 321500, party: 'Conservative Union', change: '+2.1%' },
  { name: 'Emily Rodriguez', votes: 289400, party: 'Green Future', change: '+1.5%' },
]

const pieData = [
  { name: 'Progressive Alliance', value: 452300, color: '#1E3A8A' },
  { name: 'Unity Party', value: 389200, color: '#3B82F6' },
  { name: 'Conservative Union', value: 321500, color: '#10B981' },
  { name: 'Green Future', value: 289400, color: '#F59E0B' },
]

const COLORS = ['#1E3A8A', '#3B82F6', '#10B981', '#F59E0B']

export function AdminResults() {
  const totalVotes = candidateData.reduce((sum, item) => sum + item.votes, 0)

  const handleExport = () => {
    // In a real app, this would export the results to a file
    console.log('Exporting results...')
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-heading font-bold text-text mb-2">
            Monitor Results
          </h1>
          <p className="text-text-light">
            Real-time election results and comprehensive analytics.
          </p>
        </div>
        <Button onClick={handleExport}>
          <Download className="h-4 w-4 mr-2" />
          Export Results
        </Button>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            label: 'Total Votes',
            value: totalVotes.toLocaleString(),
            icon: TrendingUp,
            color: 'text-primary',
          },
          {
            label: 'Voter Turnout',
            value: '74.4%',
            icon: TrendingUp,
            color: 'text-accent',
          },
          {
            label: 'Leading Candidate',
            value: 'Sarah Johnson',
            icon: TrendingUp,
            color: 'text-secondary',
          },
          {
            label: 'Total Candidates',
            value: '4',
            icon: TrendingUp,
            color: 'text-alert',
          },
        ].map((stat, index) => {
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
                      <p className={`text-2xl font-heading font-bold ${stat.color}`}>
                        {stat.value}
                      </p>
                    </div>
                    <Icon className={`h-10 w-10 ${stat.color} opacity-20`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Votes by Candidate</CardTitle>
              <CardDescription>Current vote distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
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

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Votes by Party</CardTitle>
              <CardDescription>Party-wise vote distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => value.toLocaleString()} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Detailed Results Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Detailed Results</CardTitle>
            <CardDescription>Complete breakdown of election results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Rank
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Candidate
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Party
                    </th>
                    <th className="text-right py-3 px-4 font-heading font-semibold text-text">
                      Votes
                    </th>
                    <th className="text-right py-3 px-4 font-heading font-semibold text-text">
                      Percentage
                    </th>
                    <th className="text-right py-3 px-4 font-heading font-semibold text-text">
                      Change
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {candidateData
                    .sort((a, b) => b.votes - a.votes)
                    .map((candidate, index) => {
                      const percentage = ((candidate.votes / totalVotes) * 100).toFixed(2)
                      return (
                        <tr
                          key={candidate.name}
                          className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                        >
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                                index === 0
                                  ? 'bg-accent text-white'
                                  : 'bg-gray-200 text-text'
                              }`}
                            >
                              {index + 1}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-medium text-text">
                            {candidate.name}
                          </td>
                          <td className="py-3 px-4 text-text-light">{candidate.party}</td>
                          <td className="py-3 px-4 text-right font-semibold text-text">
                            {candidate.votes.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-right font-semibold text-primary">
                            {percentage}%
                          </td>
                          <td className="py-3 px-4 text-right font-semibold text-accent">
                            {candidate.change}
                          </td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

