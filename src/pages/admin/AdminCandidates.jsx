import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Plus, Edit, Trash2, Search } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/use-toast'

const initialCandidates = [
  {
    id: '1',
    name: 'Sarah Johnson',
    party: 'Progressive Alliance',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    votes: 452300,
  },
  {
    id: '2',
    name: 'Michael Chen',
    party: 'Unity Party',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    votes: 389200,
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    party: 'Green Future',
    position: 'Vice President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    votes: 289400,
  },
  {
    id: '4',
    name: 'David Thompson',
    party: 'Conservative Union',
    position: 'President',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    votes: 321500,
  },
]

export function AdminCandidates() {
  const [candidates, setCandidates] = useState(initialCandidates)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCandidate, setEditingCandidate] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const { toast } = useToast()
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const filteredCandidates = candidates.filter(
    (candidate) =>
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.party.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const onSubmit = (data) => {
    if (editingCandidate) {
      // Update existing candidate
      setCandidates(
        candidates.map((c) =>
          c.id === editingCandidate.id
            ? { ...c, ...data, votes: editingCandidate.votes }
            : c
        )
      )
      toast({
        title: 'Candidate Updated',
        description: `${data.name} has been successfully updated.`,
        variant: 'success',
      })
    } else {
      // Add new candidate
      const newCandidate = {
        id: Date.now().toString(),
        ...data,
        votes: 0,
      }
      setCandidates([...candidates, newCandidate])
      toast({
        title: 'Candidate Added',
        description: `${data.name} has been successfully added.`,
        variant: 'success',
      })
    }
    reset()
    setIsDialogOpen(false)
    setEditingCandidate(null)
  }

  const handleEdit = (candidate) => {
    setEditingCandidate(candidate)
    reset({
      name: candidate.name,
      party: candidate.party,
      position: candidate.position,
      photo: candidate.photo,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id) => {
    setCandidates(candidates.filter((c) => c.id !== id))
    toast({
      title: 'Candidate Deleted',
      description: 'The candidate has been removed from the system.',
      variant: 'destructive',
    })
  }

  const handleAddNew = () => {
    setEditingCandidate(null)
    reset()
    setIsDialogOpen(true)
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
            Manage Candidates
          </h1>
          <p className="text-text-light">
            Add, edit, or remove candidates from the election.
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add Candidate
        </Button>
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

      {/* Candidates Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Candidates List</CardTitle>
            <CardDescription>
              {filteredCandidates.length} candidate(s) found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Photo
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Party
                    </th>
                    <th className="text-left py-3 px-4 font-heading font-semibold text-text">
                      Position
                    </th>
                    <th className="text-right py-3 px-4 font-heading font-semibold text-text">
                      Votes
                    </th>
                    <th className="text-right py-3 px-4 font-heading font-semibold text-text">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCandidates.map((candidate) => (
                    <tr
                      key={candidate.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <img
                          src={candidate.photo}
                          alt={candidate.name}
                          className="w-12 h-12 rounded-full"
                        />
                      </td>
                      <td className="py-3 px-4 font-medium text-text">
                        {candidate.name}
                      </td>
                      <td className="py-3 px-4 text-text-light">
                        {candidate.party}
                      </td>
                      <td className="py-3 px-4 text-text-light">
                        {candidate.position}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-text">
                        {candidate.votes.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(candidate)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(candidate.id)}
                          >
                            <Trash2 className="h-4 w-4 text-error" />
                          </Button>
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

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCandidate ? 'Edit Candidate' : 'Add New Candidate'}
            </DialogTitle>
            <DialogDescription>
              {editingCandidate
                ? 'Update candidate information below.'
                : 'Fill in the details to add a new candidate.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                {...register('name', { required: 'Name is required' })}
                placeholder="Candidate name"
              />
              {errors.name && (
                <p className="text-error text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="party">Party</Label>
              <Input
                id="party"
                {...register('party', { required: 'Party is required' })}
                placeholder="Political party"
              />
              {errors.party && (
                <p className="text-error text-sm mt-1">{errors.party.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="position">Position</Label>
              <Input
                id="position"
                {...register('position', { required: 'Position is required' })}
                placeholder="Running position"
              />
              {errors.position && (
                <p className="text-error text-sm mt-1">{errors.position.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="photo">Photo URL</Label>
              <Input
                id="photo"
                {...register('photo', { required: 'Photo URL is required' })}
                placeholder="https://example.com/photo.jpg"
              />
              {errors.photo && (
                <p className="text-error text-sm mt-1">{errors.photo.message}</p>
              )}
            </div>

            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsDialogOpen(false)
                  setEditingCandidate(null)
                  reset()
                }}
              >
                Cancel
              </Button>
              <Button type="submit">
                {editingCandidate ? 'Update' : 'Add'} Candidate
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

