import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Users, BarChart3, Clock, CheckCircle, Lock } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useState, useEffect } from 'react'

export function Home() {
  const { isAuthenticated } = useAuth()
  const [timeRemaining, setTimeRemaining] = useState({
    days: 30,
    hours: 12,
    minutes: 45,
    seconds: 0,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        let { days, hours, minutes, seconds } = prev
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else if (days > 0) {
          days--
          hours = 23
          minutes = 59
          seconds = 59
        }
        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: Shield,
      title: 'Secure Voting',
      description: 'Advanced encryption and security measures to protect your vote.',
    },
    {
      icon: Users,
      title: 'Transparent Process',
      description: 'Open and verifiable election results for complete transparency.',
    },
    {
      icon: BarChart3,
      title: 'Real-time Results',
      description: 'Live updates and comprehensive analytics of election data.',
    },
    {
      icon: Lock,
      title: 'Privacy Protected',
      description: 'Your personal information is kept confidential and secure.',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-secondary text-white pt-24 pb-16 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                Your Voice,
                <br />
                <span className="text-accent-light">Your Choice</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                Participate in the democratic process with confidence. Our secure
                platform ensures every vote counts in a transparent and accessible manner.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {isAuthenticated ? (
                  <Link to="/voter/dashboard">
                    <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                      Go to Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/login">
                      <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                        Vote Now
                      </Button>
                    </Link>
                    <Link to="/candidates">
                      <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                        View Candidates
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="text-center mb-6">
                  <Clock className="h-12 w-12 mx-auto mb-4" />
                  <h3 className="text-2xl font-heading font-semibold mb-2">
                    Election Countdown
                  </h3>
                  <p className="text-blue-100">Time remaining until election day</p>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {Object.entries(timeRemaining).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-2">
                        <div className="text-3xl font-bold font-heading">{value}</div>
                      </div>
                      <div className="text-sm text-blue-100 uppercase tracking-wide">
                        {key}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-text">
              About the Election
            </h2>
            <p className="text-lg text-text-light max-w-3xl mx-auto">
              We are committed to conducting fair, transparent, and secure elections.
              Our platform uses state-of-the-art technology to ensure the integrity
              of every vote while maintaining complete transparency for all citizens.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full text-center hover:shadow-xl transition-shadow">
                    <CardHeader>
                      <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-text">
              Election Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Registered Voters', value: '2,543,892', icon: Users },
              { label: 'Candidates', value: '24', icon: Users },
              { label: 'Votes Cast', value: '1,892,456', icon: CheckCircle },
            ].map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="text-center">
                    <CardContent className="pt-6">
                      <Icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                      <div className="text-4xl font-heading font-bold text-text mb-2">
                        {stat.value}
                      </div>
                      <div className="text-text-light">{stat.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

