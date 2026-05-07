import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useAuth } from '../contexts/AuthContext'
import { Heart, User, Users, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react'

const Login = () => {
  const navigate = useNavigate()
  const { login, sendOTP } = useAuth()
  const [selectedRole, setSelectedRole] = useState('owner')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const result = await login(data, selectedRole)
      
      if (result.success) {
        toast.success(`Welcome back, ${result.data.profile?.firstName || result.data.email}!`)
        navigate(`/${selectedRole}/dashboard`)
      } else {
        toast.error(result.error)
      }
    } catch (error) {
      toast.error('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSendOTP = async () => {
    const phone = watch('phone')
    if (!phone) {
      toast.error('Please enter a phone number')
      return
    }

    setLoading(true)
    try {
      const result = await sendOTP(phone)
      if (result.success) {
        toast.success('OTP sent successfully!')
        setOtpSent(true)
      } else {
        toast.error(result.error)
      }
    } catch (error) {
      toast.error('Failed to send OTP')
    } finally {
      setLoading(false)
    }
  }

  const roles = [
    {
      id: 'owner',
      name: 'Owner/Admin',
      icon: User,
      description: 'Full system access',
      fields: ['email', 'password']
    },
    {
      id: 'worker',
      name: 'Worker',
      icon: Users,
      description: 'Staff access',
      fields: ['phone', 'otp']
    },
    {
      id: 'donor',
      name: 'Donor',
      icon: Heart,
      description: 'Donor access',
      fields: ['idNumber']
    }
  ]

  const currentRole = roles.find(r => r.id === selectedRole)

  return (
    <div className="min-h-screen bg-background-main flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-accent-red rounded-full p-3">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-primary-black mb-2">
            Blood Bank System
          </h1>
          <p className="text-primary-gray">
            Sign in to manage blood donations
          </p>
        </div>

        {/* Role Selection */}
        <div className="card p-6 mb-6">
          <h2 className="text-lg font-semibold text-primary-black mb-4">
            Select Your Role
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {roles.map((role) => {
              const Icon = role.icon
              return (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    selectedRole === role.id
                      ? 'border-accent-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className={`h-6 w-6 mx-auto mb-1 ${
                    selectedRole === role.id ? 'text-accent-red' : 'text-primary-gray'
                  }`} />
                  <p className={`text-xs font-medium ${
                    selectedRole === role.id ? 'text-accent-red' : 'text-primary-gray'
                  }`}>
                    {role.name}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Login Form */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-primary-black mb-4">
            {currentRole.name} Login
          </h2>
          <p className="text-sm text-primary-gray mb-6">
            {currentRole.description}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email Field */}
            {currentRole.fields.includes('email') && (
              <div>
                <label className="label">
                  <Mail className="h-4 w-4 inline mr-1" />
                  Email Address
                </label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className="input-field"
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <p className="text-accent-red text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
            )}

            {/* Phone Field */}
            {currentRole.fields.includes('phone') && (
              <div>
                <label className="label">
                  <Phone className="h-4 w-4 inline mr-1" />
                  Phone Number
                </label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    {...register('phone', { 
                      required: 'Phone number is required',
                      pattern: {
                        value: /^\+?[1-9]\d{1,14}$/,
                        message: 'Invalid phone number'
                      }
                    })}
                    className="input-field"
                    placeholder="+1234567890"
                  />
                  {!otpSent && (
                    <button
                      type="button"
                      onClick={handleSendOTP}
                      disabled={loading}
                      className="btn-outline px-4"
                    >
                      Send OTP
                    </button>
                  )}
                </div>
                {errors.phone && (
                  <p className="text-accent-red text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>
            )}

            {/* OTP Field */}
            {currentRole.fields.includes('otp') && otpSent && (
              <div>
                <label className="label">
                  <Lock className="h-4 w-4 inline mr-1" />
                  OTP Code
                </label>
                <input
                  type="text"
                  {...register('otp', { 
                    required: 'OTP is required',
                    pattern: {
                      value: /^\d{6}$/,
                      message: 'OTP must be 6 digits'
                    }
                  })}
                  className="input-field"
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                />
                {errors.otp && (
                  <p className="text-accent-red text-sm mt-1">{errors.otp.message}</p>
                )}
              </div>
            )}

            {/* Password Field */}
            {currentRole.fields.includes('password') && (
              <div>
                <label className="label">
                  <Lock className="h-4 w-4 inline mr-1" />
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('password', { 
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters'
                      }
                    })}
                    className="input-field pr-10"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary-gray hover:text-primary-black"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-accent-red text-sm mt-1">{errors.password.message}</p>
                )}
              </div>
            )}

            {/* ID Number Field */}
            {currentRole.fields.includes('idNumber') && (
              <div>
                <label className="label">
                  <User className="h-4 w-4 inline mr-1" />
                  ID Number
                </label>
                <input
                  type="text"
                  {...register('idNumber', { 
                    required: 'ID number is required',
                    minLength: {
                      value: 6,
                      message: 'ID number must be at least 6 characters'
                    }
                  })}
                  className="input-field"
                  placeholder="Enter your ID number"
                />
                {errors.idNumber && (
                  <p className="text-accent-red text-sm mt-1">{errors.idNumber.message}</p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-sm text-primary-gray">
            Need help? Contact your system administrator
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
