import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail, Phone, MapPin, Clock, MessageSquare, Send } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/use-toast'

export function Contact() {
  const { toast } = useToast()
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  })

  const onSubmit = (data) => {
    // In a real app, this would send the form data to a server
    console.log(data)
    toast({
      title: 'Message Sent',
      description: 'Thank you for contacting us. We will get back to you soon.',
      variant: 'success',
    })
    reset()
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (234) 567-8900',
      subtitle: 'Mon-Fri 9AM-5PM',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@election.gov',
      subtitle: 'We respond within 24 hours',
    },
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Democracy Street',
      subtitle: 'Capital City, State 12345',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      content: 'Monday - Friday',
      subtitle: '9:00 AM - 5:00 PM',
    },
  ]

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
            Contact Us
          </h1>
          <p className="text-lg text-text-light max-w-2xl mx-auto">
            Have questions or need assistance? We're here to help. Reach out to us
            through any of the following channels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-text mb-1">
                            {info.title}
                          </h3>
                          <p className="text-text font-medium">{info.content}</p>
                          <p className="text-text-light text-sm mt-1">{info.subtitle}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}

            {/* FAQ Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Frequently Asked Questions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-text mb-1">
                      How do I register to vote?
                    </h4>
                    <p className="text-text-light text-sm">
                      You can register online through our portal or visit any registration
                      center. Make sure to bring valid identification.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-text mb-1">
                      When is the election day?
                    </h4>
                    <p className="text-text-light text-sm">
                      The election is scheduled for [Date]. Voting will be open from 7 AM to 7 PM.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-text mb-1">
                      How do I verify my vote was counted?
                    </h4>
                    <p className="text-text-light text-sm">
                      After voting, you'll receive a confirmation receipt. You can also check
                      your voting status in your dashboard.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      {...register('name', { required: 'Name is required' })}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="text-error text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address',
                        },
                      })}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="text-error text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      {...register('subject', { required: 'Subject is required' })}
                      placeholder="What is this regarding?"
                    />
                    {errors.subject && (
                      <p className="text-error text-sm mt-1">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <textarea
                      id="message"
                      {...register('message', { required: 'Message is required' })}
                      placeholder="Your message..."
                      rows={5}
                      className="flex w-full border-b-2 border-gray-300 bg-transparent px-3 py-2 text-base text-text placeholder:text-text-light focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-error text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

