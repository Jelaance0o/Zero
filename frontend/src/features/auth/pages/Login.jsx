import  { useState } from 'react'
import ParticlesBackground from '../components/ParticlesBackground';
import { Link, Navigate, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import {useAuth} from "../hooks/useAuth.js"

const Login = () => {
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const user = useSelector(state=> state.auth.user)
  const loading = useSelector(state=> state.auth.loading)

  const { handleLogin } = useAuth()
  const error = useSelector((state) => state.auth.error)

  const navigate = useNavigate()

  if(!loading && user){
    return <Navigate to="/" />
  }

  const handleSubmit = async(e)=>{
    e.preventDefault()
  
    const isLoggedIn = await handleLogin(email, password)

    if (isLoggedIn) {
      navigate("/")
    }
  }

  return (
    <>
      <div className="relative min-h-screen bg-[#090909] flex items-center justify-center px-4 overflow-hidden">
        {/* Background particles */}
        <div className="absolute inset-0 z-0">
          <ParticlesBackground />
        </div>
        <div className="relative z-10 w-full max-w-sm">
          <div className="mb-10">
            <h1 className="text-2xl font-semibold text-white tracking-tight">
              Welcome back to Zero<span className="text-gray-500">.</span>
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Enter your details to sign in to your account.
            </p>
          </div>

          <form className="space-y-5"
          onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-[#141414] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-gray-500 transition"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-gray-400">Password</label>
                <a
                  href="#"
                  className="text-xs text-gray-500 hover:text-white transition"
                >
                  Forgot password?
                </a>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  placeholder="Enter your password"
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
              Sign in
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?
            <Link to={"/register"} className='ml-1 text-white'>Create an account.</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login
