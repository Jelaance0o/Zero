import { useState } from 'react'
import ParticlesBackground from '../components/ParticlesBackground';
import { Link, Navigate } from 'react-router';
import { useAuth } from "../hooks/useAuth.js"
import { useSelector } from 'react-redux';


const Register = () => {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  
  const user = useSelector((state) => state.auth.user);
  const loading = useSelector((state) => state.auth.loading);
  const error = useSelector((state) => state.auth.error)

  const { handleRegister } = useAuth()
  if(!loading && user){
    return <Navigate to="/" replace />
  }



  const handleSubmit = async (e) => {
    e.preventDefault()
    await handleRegister(email, username, password)
  }

  return (
    <div className="relative min-h-screen bg-[#090909] flex items-center justify-center px-4 overflow-hidden">
      <ParticlesBackground />
      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-10">
          <h1 className="text-2xl font-semibold text-white tracking-tight">
            Create an account<span className="text-gray-500">.</span>
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Enter your details to get started.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full bg-[#141414] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-gray-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full bg-[#141414] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-gray-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full bg-[#141414] border border-[#292929] rounded-lg px-4 pr-16 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-gray-500 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-3 text-xs text-gray-400 hover:text-white transition"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-white text-black font-medium text-sm py-3 rounded-lg hover:bg-gray-200 transition duration-200"
          >
            Create account
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-8">
          Already have an account?
          <span>
            <Link to={"/login"} className="ml-1 text-white">
              Login Here
            </Link>
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register
