import { useState } from 'react'
import { Link } from 'react-router-dom'
import InputField from '../../components/common/forms/InputField'
import PrimaryButton from '../../components/common/buttons/PrimaryButton'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle password reset logic
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <InputField
        label="Email address"
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <div>
        <PrimaryButton type="submit" fullWidth>
          Send Reset Link
        </PrimaryButton>
      </div>

      <div className="text-sm text-center">
        <Link
          to="/login"
          className="font-medium text-mint-600 hover:text-mint-500"
        >
          Back to login
        </Link>
      </div>
    </form>
  )
}