import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
  ResponsiveContainer,
} from 'recharts'
import { CheckCircle, TrendingUp, Users } from 'lucide-react'

const barData = [
  { name: 'Sarah Johnson', votes: 452300, party: 'Progressive Alliance' },
  { name: 'Michael Chen', votes: 389200, party: 'Unity Party' },
  { name: 'David Thompson', votes: 321500, party: 'Conservative Union' },
  { name: 'Emily Rodriguez', votes: 289400, party: 'Green Future' },
]

const pieData = [
  { name: 'Progressive Alliance', value: 452300, color: '#1E3A8A' },
  { name: 'Unity Party', value: 389200, color: '#3B82F6' },
  { name: 'Conservative Union', value: 321500, color: '#10B981' },
  { name: 'Green Future', value: 289400, color: '#F59E0B' },
]

const COLORS = ['#1E3A8A', '#3B82F6', '#10B981', '#F59E0B']

export function VoterResults() {
  const totalVotes = barData.reduce((sum, item) => sum + item.votes, 0)

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Election Results
        </h1>
        <p className="text-text-light">
          Real-time results and comprehensive analytics from the election.
        </p>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: 'Total Votes',
            value: totalVotes.toLocaleString(),
            icon: CheckCircle,
            color: 'text-primary',
          },
          {
            label: 'Voter Turnout',
            value: '74.4%',
            icon: TrendingUp,
            color: 'text-accent',
          },
          {
            label: 'Candidates',
            value: '4',
            icon: Users,
            color: 'text-secondary',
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
                      <p className={`text-3xl font-heading font-bold ${stat.color}`}>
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Votes by Candidate</CardTitle>
              <CardDescription>Total votes received by each candidate</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip formatter={(value) => value.toLocaleString()} />
                  <Bar dataKey="votes" fill="#1E3A8A" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Votes by Party</CardTitle>
              <CardDescription>Distribution of votes across parties</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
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
    </div>
  )
}

