import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/use-toast'
import { Save, Bell, Shield, Globe } from 'lucide-react'

export function AdminSettings() {
  const { toast } = useToast()
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      electionName: 'General Election 2024',
      startDate: '2024-02-01',
      endDate: '2024-02-28',
      timezone: 'UTC-5',
      notifications: true,
      twoFactor: false,
    },
  })

  const onSubmit = (data) => {
    // In a real app, this would save settings via API
    toast({
      title: 'Settings Saved',
      description: 'Your settings have been successfully updated.',
      variant: 'success',
    })
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Settings
        </h1>
        <p className="text-text-light">
          Configure election settings and system preferences.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Election Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                Election Settings
              </CardTitle>
              <CardDescription>
                Configure election dates and basic information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <Label htmlFor="electionName">Election Name</Label>
                  <Input
                    id="electionName"
                    {...register('electionName', { required: 'Election name is required' })}
                  />
                  {errors.electionName && (
                    <p className="text-error text-sm mt-1">{errors.electionName.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    {...register('startDate', { required: 'Start date is required' })}
                  />
                  {errors.startDate && (
                    <p className="text-error text-sm mt-1">{errors.startDate.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    {...register('endDate', { required: 'End date is required' })}
                  />
                  {errors.endDate && (
                    <p className="text-error text-sm mt-1">{errors.endDate.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input
                    id="timezone"
                    {...register('timezone', { required: 'Timezone is required' })}
                  />
                  {errors.timezone && (
                    <p className="text-error text-sm mt-1">{errors.timezone.message}</p>
                  )}
                </div>

                <Button type="submit">
                  <Save className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Security Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security Settings
              </CardTitle>
              <CardDescription>
                Manage security and notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <Label htmlFor="notifications" className="font-semibold">
                      Email Notifications
                    </Label>
                    <p className="text-sm text-text-light">
                      Receive email alerts for important events
                    </p>
                  </div>
                  <input
                    id="notifications"
                    type="checkbox"
                    {...register('notifications')}
                    className="w-5 h-5 text-primary focus:ring-primary rounded"
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <Label htmlFor="twoFactor" className="font-semibold">
                      Two-Factor Authentication
                    </Label>
                    <p className="text-sm text-text-light">
                      Require 2FA for admin login
                    </p>
                  </div>
                  <input
                    id="twoFactor"
                    type="checkbox"
                    {...register('twoFactor')}
                    className="w-5 h-5 text-primary focus:ring-primary rounded"
                  />
                </div>

                <Button type="submit" variant="outline" className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  Save Security Settings
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

