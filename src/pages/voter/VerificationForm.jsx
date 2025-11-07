import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Shield, Lock, CheckCircle, AlertCircle, Loader2, Upload, File, X, FileText } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import { useAuth } from '@/context/AuthContext'
import { useForm } from 'react-hook-form'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { processAadhaarDocument } from '@/lib/ocrService'

export function VerificationForm() {
  const { method } = useParams()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { user, verifyIdentity, sendOTP, verifyOTP } = useAuth()
  const [isVerifying, setIsVerifying] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [showOTPDialog, setShowOTPDialog] = useState(false)
  const [otpTimer, setOtpTimer] = useState(0)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [generatedOTP, setGeneratedOTP] = useState(null) // Store OTP for demo display
  const [uploadedFile, setUploadedFile] = useState(null)
  const [filePreview, setFilePreview] = useState(null)
  const [isProcessingOCR, setIsProcessingOCR] = useState(false)
  const [extractedData, setExtractedData] = useState(null)
  const [verificationMode, setVerificationMode] = useState('upload') // 'upload' or 'manual'
  const fileInputRef = useRef(null)
  
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm()

  const isAadhaar = method === 'aadhaar'

  // OTP Timer countdown
  useEffect(() => {
    if (otpTimer > 0) {
      const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [otpTimer])

  // Handle file upload
  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
    if (!validTypes.includes(file.type)) {
      toast({
        title: 'Invalid File Type',
        description: 'Please upload a JPEG, PNG image or PDF file',
        variant: 'destructive',
      })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: 'File Too Large',
        description: 'Please upload a file smaller than 5MB',
        variant: 'destructive',
      })
      return
    }

    setUploadedFile(file)
    
    // Create preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => setFilePreview(e.target.result)
      reader.readAsDataURL(file)
    } else {
      setFilePreview(null)
    }

    // Process OCR
    setIsProcessingOCR(true)
    try {
      const result = await processAadhaarDocument(file)
      
      if (result.success) {
        setExtractedData(result)
        
        // Auto-fill form fields if data extracted
        if (result.aadhaarNumber) {
          setValue('idNumber', result.aadhaarNumber)
        }
        
        // Show extracted information
        const dobStr = result.dob ? result.dob.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : 'Not found'
        
        toast({
          title: 'Document Processed',
          description: `Extracted: ${result.name ? result.name + ', ' : ''}DOB: ${dobStr}, Age: ${result.age !== null ? result.age : 'N/A'}`,
          variant: 'success',
        })

        // Log extracted text for debugging
        console.log('Extracted Text:', result.extractedText)
        console.log('Parsed DOB:', result.dob)
        console.log('Calculated Age:', result.age)

        // Check age eligibility
        if (result.age !== null && result.age < 18) {
          toast({
            title: 'Age Verification Failed',
            description: `You are ${result.age} years old. You must be 18 years or older to vote.`,
            variant: 'destructive',
          })
        }
      } else {
        toast({
          title: 'OCR Processing Failed',
          description: result.error || 'Could not extract data from document. Please enter manually.',
          variant: 'destructive',
        })
      }
    } catch (error) {
      console.error('OCR Processing Error:', error)
      toast({
        title: 'Processing Error',
        description: 'Failed to process document. Please try again or enter manually.',
        variant: 'destructive',
      })
    } finally {
      setIsProcessingOCR(false)
    }
  }

  const handleRemoveFile = () => {
    setUploadedFile(null)
    setFilePreview(null)
    setExtractedData(null)
    setValue('idNumber', '')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSendOTP = async () => {
    if (!phoneNumber || phoneNumber.length !== 10) {
      toast({
        title: 'Invalid Phone Number',
        description: 'Please enter a valid 10-digit phone number',
        variant: 'destructive',
      })
      return
    }

    try {
      const result = await sendOTP(phoneNumber)
      if (result.success) {
        setOtpSent(true)
        setOtpTimer(30)
        setGeneratedOTP(result.otp) // Store OTP for display (demo only)
        setShowOTPDialog(true)
        toast({
          title: 'OTP Sent',
          description: `OTP has been sent to ${phoneNumber}. Check the OTP dialog for the code (demo mode).`,
          variant: 'success',
        })
      } else {
        toast({
          title: 'Failed to Send OTP',
          description: result.error || 'Please try again',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send OTP. Please try again.',
        variant: 'destructive',
      })
    }
  }

  const handleVerifyOTP = async (data) => {
    try {
      const result = await verifyOTP(phoneNumber, data.otp)
      if (result.success) {
        setOtpVerified(true)
        setShowOTPDialog(false)
        toast({
          title: 'OTP Verified',
          description: 'Phone number verified successfully',
          variant: 'success',
        })
      } else {
        toast({
          title: 'Invalid OTP',
          description: result.error || 'Please enter the correct OTP',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to verify OTP. Please try again.',
        variant: 'destructive',
      })
    }
  }

  const onSubmit = async (data) => {
    if (!otpVerified) {
      toast({
        title: 'OTP Required',
        description: 'Please verify your phone number with OTP first',
        variant: 'destructive',
      })
      return
    }

    // For Aadhaar, check if file is uploaded or manual entry
    if (isAadhaar && verificationMode === 'upload' && !uploadedFile) {
      toast({
        title: 'Document Required',
        description: 'Please upload your Aadhaar document or switch to manual entry',
        variant: 'destructive',
      })
      return
    }

    // Get Aadhaar number from extracted data or form input
    let aadhaarNumber = data.idNumber
    if (isAadhaar && verificationMode === 'upload' && extractedData?.aadhaarNumber) {
      aadhaarNumber = extractedData.aadhaarNumber
    }

    setIsVerifying(true)

    try {
      // Use extracted age from OCR if available, otherwise calculate from manual entry
      let age = null
      let dob = null
      
      if (extractedData && extractedData.age !== null) {
        // Use OCR extracted age and DOB
        age = extractedData.age
        dob = extractedData.dob
      } else if (isAadhaar && aadhaarNumber.length === 12) {
        // Fallback: Mock age calculation from Aadhaar number
        const dobYear = parseInt(aadhaarNumber.substring(0, 2))
        const currentYear = new Date().getFullYear()
        const birthYear = dobYear < 50 ? 2000 + dobYear : 1900 + dobYear
        age = currentYear - birthYear
        // Create a mock DOB for manual entry
        dob = new Date(birthYear, 0, 1)
      }

      // Check age eligibility before proceeding
      if (age !== null && age < 18) {
        toast({
          title: 'Verification Failed',
          description: `You are ${age} years old. You must be 18 years or older to vote.`,
          variant: 'destructive',
        })
        setIsVerifying(false)
        return
      }

      const result = await verifyIdentity({
        method: method,
        idNumber: aadhaarNumber,
        phoneNumber: phoneNumber,
        age: age,
        dob: dob,
        extractedData: extractedData,
      })

      if (result.success) {
        if (result.age && result.age < 18) {
          toast({
            title: 'Verification Failed',
            description: 'You must be 18 years or older to vote',
            variant: 'destructive',
          })
          setIsVerifying(false)
          return
        }

        // Navigate to success page
        navigate('/voter/verify/success', {
          state: {
            name: result.name || user?.name,
            voterId: result.voterId || data.idNumber,
            method: method,
          },
        })
      } else {
        navigate('/voter/verify/failed', {
          state: {
            reason: result.error || 'Verification failed',
          },
        })
      }
    } catch (error) {
      toast({
        title: 'Verification Error',
        description: 'An error occurred during verification. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="rounded-2xl bg-white shadow-xl border-2 border-primary/20">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl font-heading mb-2">
                {isAadhaar ? 'Aadhaar Verification' : 'Voter ID Verification'}
              </CardTitle>
              <CardDescription className="text-base">
                {isAadhaar 
                  ? 'Upload your Aadhaar document or enter your Aadhaar number manually' 
                  : 'Enter your 10-character Voter ID to verify your identity'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Aadhaar Upload Option */}
                {isAadhaar && (
                  <div className="space-y-4">
                    <div className="flex gap-2 border-b pb-4">
                      <Button
                        type="button"
                        variant={verificationMode === 'upload' ? 'default' : 'outline'}
                        onClick={() => {
                          setVerificationMode('upload')
                          // Clear manual entry when switching to upload
                          setValue('idNumber', '')
                        }}
                        className="flex-1"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Document
                      </Button>
                      <Button
                        type="button"
                        variant={verificationMode === 'manual' ? 'default' : 'outline'}
                        onClick={() => {
                          setVerificationMode('manual')
                          // Clear uploaded file when switching to manual
                          handleRemoveFile()
                        }}
                        className="flex-1"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Enter Manually
                      </Button>
                    </div>

                    {verificationMode === 'upload' && (
                      <div>
                        <Label>Upload Aadhaar Document</Label>
                        {!uploadedFile ? (
                          <div className="mt-2">
                            <label
                              htmlFor="aadhaarFile"
                              className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                            >
                              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <Upload className="h-10 w-10 text-gray-400 mb-2" />
                                <p className="mb-2 text-sm text-gray-500">
                                  <span className="font-semibold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-gray-500">
                                  PNG, JPG, PDF (MAX. 5MB)
                                </p>
                              </div>
                              <input
                                id="aadhaarFile"
                                type="file"
                                className="hidden"
                                accept="image/*,application/pdf"
                                onChange={handleFileUpload}
                                ref={fileInputRef}
                                disabled={isProcessingOCR || isVerifying}
                              />
                            </label>
                          </div>
                        ) : (
                          <div className="mt-2">
                            <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  {filePreview ? (
                                    <img
                                      src={filePreview}
                                      alt="Aadhaar preview"
                                      className="h-16 w-16 object-cover rounded"
                                    />
                                  ) : (
                                    <File className="h-12 w-12 text-gray-400" />
                                  )}
                                  <div>
                                    <p className="text-sm font-medium text-text">
                                      {uploadedFile.name}
                                    </p>
                                    <p className="text-xs text-text-light">
                                      {(uploadedFile.size / 1024).toFixed(2)} KB
                                    </p>
                                  </div>
                                </div>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={handleRemoveFile}
                                  disabled={isProcessingOCR || isVerifying}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>

                            {isProcessingOCR && (
                              <div className="mt-3 flex items-center space-x-2 text-sm text-primary">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Processing document and extracting information...</span>
                              </div>
                            )}

                            {extractedData && !isProcessingOCR && (
                              <div className="mt-3 space-y-3">
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                  <div className="flex items-start space-x-2">
                                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                                    <div className="flex-1">
                                      <p className="font-semibold text-green-800 mb-2">Information Extracted:</p>
                                      <div className="space-y-1 text-sm text-green-700">
                                        {extractedData.name && (
                                          <p><span className="font-medium">Name:</span> {extractedData.name}</p>
                                        )}
                                        {extractedData.dob && (
                                          <p>
                                            <span className="font-medium">Date of Birth:</span>{' '}
                                            {extractedData.dob.toLocaleDateString('en-GB', { 
                                              day: '2-digit', 
                                              month: '2-digit', 
                                              year: 'numeric' 
                                            })}
                                          </p>
                                        )}
                                        {extractedData.age !== null && (
                                          <p>
                                            <span className="font-medium">Age:</span> {extractedData.age} years
                                            {extractedData.age >= 18 ? (
                                              <span className="ml-2 text-green-600 font-semibold">✓ Eligible</span>
                                            ) : (
                                              <span className="ml-2 text-red-600 font-semibold">✗ Not Eligible (Under 18)</span>
                                            )}
                                          </p>
                                        )}
                                        {extractedData.aadhaarNumber && (
                                          <p><span className="font-medium">Aadhaar Number:</span> {extractedData.aadhaarNumber}</p>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Show extracted text for debugging/verification */}
                                {extractedData.extractedText && (
                                  <details className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                    <summary className="text-sm font-medium text-gray-700 cursor-pointer">
                                      View Extracted Text (for verification)
                                    </summary>
                                    <pre className="mt-2 text-xs text-gray-600 whitespace-pre-wrap break-words max-h-32 overflow-y-auto">
                                      {extractedData.extractedText}
                                    </pre>
                                  </details>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* ID Number Input - Show for manual mode or when upload mode but no file uploaded yet */}
                {(verificationMode === 'manual' || !isAadhaar || (isAadhaar && verificationMode === 'upload' && !uploadedFile)) && (
                  <div>
                    <Label htmlFor="idNumber">
                      {isAadhaar ? 'Aadhaar Number' : 'Voter ID'}
                      {isAadhaar && verificationMode === 'upload' && (
                        <span className="text-text-light text-sm ml-2">(or upload document above)</span>
                      )}
                    </Label>
                    <Input
                      id="idNumber"
                      type="text"
                      maxLength={isAadhaar ? 12 : 10}
                      placeholder={isAadhaar ? '1234 5678 9012' : 'ABC1234567'}
                      disabled={isVerifying || (isAadhaar && verificationMode === 'upload' && uploadedFile && extractedData)}
                      {...register('idNumber', {
                        required: (verificationMode === 'manual' || !isAadhaar || (isAadhaar && verificationMode === 'upload' && !uploadedFile)) 
                          ? `${isAadhaar ? 'Aadhaar number' : 'Voter ID'} is required` 
                          : false,
                        pattern: isAadhaar
                          ? {
                              value: /^\d{12}$/,
                              message: 'Aadhaar must be 12 digits',
                            }
                          : {
                              value: /^[A-Z0-9]{10}$/,
                              message: 'Voter ID must be 10 alphanumeric characters',
                            },
                      })}
                      className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none text-lg tracking-wider"
                      onChange={(e) => {
                        const value = e.target.value.replace(/\s/g, '')
                        setValue('idNumber', value)
                      }}
                    />
                    {errors.idNumber && (
                      <p className="text-error text-sm mt-1">{errors.idNumber.message}</p>
                    )}
                    {isAadhaar && verificationMode === 'upload' && uploadedFile && extractedData?.aadhaarNumber && (
                      <p className="text-sm text-green-600 mt-1 font-medium">
                        ✓ Aadhaar number extracted from document: {extractedData.aadhaarNumber}
                      </p>
                    )}
                  </div>
                )}

                {/* Phone Number for OTP */}
                <div>
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <div className="flex gap-2">
                    <Input
                      id="phoneNumber"
                      type="tel"
                      maxLength={10}
                      placeholder="9876543210"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      disabled={isVerifying || otpVerified}
                      className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                    />
                    <Button
                      type="button"
                      onClick={handleSendOTP}
                      disabled={!phoneNumber || phoneNumber.length !== 10 || otpVerified || otpTimer > 0}
                      variant={otpVerified ? "outline" : "default"}
                    >
                      {otpVerified ? (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Verified
                        </>
                      ) : otpTimer > 0 ? (
                        `Resend in ${otpTimer}s`
                      ) : (
                        'Send OTP'
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-text-light mt-1">
                    OTP will be sent to your registered mobile number
                  </p>
                </div>

                {/* Security Note */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <Lock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-blue-800">
                      <p className="font-semibold mb-1">Secure Verification</p>
                      <p>All data is securely encrypted. Your information is used only for verification purposes.</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/voter/verify')}
                    disabled={isVerifying}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={
                      isVerifying || 
                      !otpVerified || 
                      isProcessingOCR ||
                      (isAadhaar && verificationMode === 'upload' && !uploadedFile) ||
                      (isAadhaar && verificationMode === 'upload' && uploadedFile && !extractedData?.aadhaarNumber)
                    }
                    className="flex-1 bg-primary hover:bg-primary-dark"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <Shield className="h-4 w-4 mr-2" />
                        Verify Identity
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* OTP Verification Dialog */}
      <Dialog open={showOTPDialog} onOpenChange={setShowOTPDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enter OTP</DialogTitle>
            <DialogDescription>
              Enter the 6-digit OTP sent to {phoneNumber}
            </DialogDescription>
          </DialogHeader>
          
          {/* Demo OTP Display - Remove in production */}
          {generatedOTP && (
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 mb-4">
              <div className="flex flex-col space-y-3">
                <div>
                  <p className="text-sm font-semibold text-blue-800 mb-2">
                    🧪 Demo Mode - OTP for Testing:
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-3xl font-bold text-blue-600 font-mono tracking-widest">
                      {generatedOTP}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          navigator.clipboard.writeText(generatedOTP)
                          toast({
                            title: 'OTP Copied',
                            description: 'OTP copied to clipboard',
                            variant: 'success',
                          })
                        }}
                      >
                        Copy
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          setValue('otp', generatedOTP)
                          toast({
                            title: 'OTP Auto-filled',
                            description: 'OTP has been filled in the input field',
                            variant: 'success',
                          })
                        }}
                      >
                        Auto Fill
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-blue-600 mt-2">
                    💡 In production, this OTP would be sent via SMS to your phone number
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(handleVerifyOTP)} className="space-y-4">
            <div>
              <Label htmlFor="otp">OTP</Label>
              <Input
                id="otp"
                type="text"
                maxLength={6}
                placeholder="000000"
                {...register('otp', {
                  required: 'OTP is required',
                  pattern: {
                    value: /^\d{6}$/,
                    message: 'OTP must be 6 digits',
                  },
                })}
                className="text-center text-2xl tracking-widest"
                autoFocus
              />
              {errors.otp && (
                <p className="text-error text-sm mt-1">{errors.otp.message}</p>
              )}
              {generatedOTP && (
                <p className="text-xs text-text-light mt-1 text-center">
                  Tip: Click the OTP above to copy it, or enter manually
                </p>
              )}
            </div>
            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowOTPDialog(false)
                  setGeneratedOTP(null)
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Verify OTP
              </Button>
            </div>
            {otpTimer > 0 && (
              <p className="text-center text-sm text-text-light">
                Resend OTP in {otpTimer} seconds
              </p>
            )}
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

