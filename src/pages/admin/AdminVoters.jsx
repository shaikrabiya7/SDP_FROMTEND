import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, CheckCircle, XCircle, Clock } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

const initialVoters = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    status: 'pending',
    registrationDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    status: 'approved',
    registrationDate: '2024-01-10',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    status: 'pending',
    registrationDate: '2024-01-18',
  },
  {
    id: '4',
    name: 'Alice Williams',
    email: 'alice.williams@example.com',
    status: 'approved',
    registrationDate: '2024-01-12',
  },
]

export function AdminVoters() {
  const [voters, setVoters] = useState(initialVoters)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const { toast } = useToast()

  const filteredVoters = voters.filter((voter) => {
    const matchesSearch =
      voter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voter.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || voter.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleApprove = (id) => {
    setVoters(
      voters.map((v) => (v.id === id ? { ...v, status: 'approved' } : v))
    )
    toast({
      title: 'Voter Approved',
      description: 'The voter registration has been approved.',
      variant: 'success',
    })
  }

  const handleReject = (id) => {
    setVoters(
      voters.map((v) => (v.id === id ? { ...v, status: 'rejected' } : v))
    )
    toast({
      title: 'Voter Rejected',
      description: 'The voter registration has been rejected.',
      variant: 'destructive',
    })
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent">
            <CheckCircle className="h-3 w-3 mr-1" />
            Approved
          </span>
        )
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-error/20 text-error">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-alert/20 text-alert">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </span>
        )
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
          Approve Voters
        </h1>
        <p className="text-text-light">
          Review and approve voter registration applications.
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-light h-5 w-5" />
          <Input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filterStatus === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('all')}
          >
            All
          </Button>
          <Button
            variant={filterStatus === 'pending' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('pending')}
          >
            Pending
          </Button>
          <Button
            variant={filterStatus === 'approved' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('approved')}
          >
            Approved
          </Button>
        </div>
      </motion.div>

      {/* Voters Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Voter Registrations</CardTitle>
            <CardDescription>
              {filteredVoters.length} registration(s) found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Email
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Registration Date
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Status
                    </th>
                    <th className="text-right py-3 px-4 font-heading font-semibold text-text">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVoters.map((voter) => (
                    <tr
                      key={voter.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4 font-medium text-text">
                        {voter.name}
                      </td>
                      <td className="py-3 px-4 text-text-light">
                        {voter.email}
                      </td>
                      <td className="py-3 px-4 text-text-light">
                        {new Date(voter.registrationDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">{getStatusBadge(voter.status)}</td>
                      <td className="py-3 px-4">
                        <div className="flex justify-end space-x-2">
                          {voter.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleApprove(voter.id)}
                                className="text-accent border-accent hover:bg-accent hover:text-white"
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleReject(voter.id)}
                                className="text-error border-error hover:bg-error hover:text-white"
                              >
                                <XCircle className="h-4 w-4 mr-1" />
                                Reject
                              </Button>
                            </>
                          )}
                          {voter.status !== 'pending' && (
                            <span className="text-text-light text-sm">No actions available</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

