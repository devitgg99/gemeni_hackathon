import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLearning } from '../../context/LearningContext';
import { Mail, Lock, User, BrainCircuit } from 'lucide-react';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signup } = useLearning();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password) {
      signup(name, email);
      navigate('/onboarding');
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Panel - Visual (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-900 to-indigo-800 opacity-90 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1951&q=80')] bg-cover bg-center"></div>
        <div className="relative z-20 flex flex-col justify-between h-full p-12 text-white">
           <div className="flex items-center space-x-2">
              <BrainCircuit className="w-8 h-8 text-indigo-300" />
              <span className="text-xl font-bold tracking-tight">Gemini<span className="text-indigo-300">Pro</span></span>
           </div>
           <div className="max-w-md">
             <h2 className="text-4xl font-extrabold mb-6 leading-tight">Your personalized path to mastery starts here.</h2>
             <ul className="space-y-4 text-gray-200">
                <li className="flex items-center"><div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>AI-generated curriculum</li>
                <li className="flex items-center"><div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>Interactive quizzes & labs</li>
                <li className="flex items-center"><div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>Real-time progress tracking</li>
             </ul>
           </div>
           <div className="text-sm text-gray-400">© 2024 GeminiPro Learning</div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 bg-white relative">
         <div className="mx-auto w-full max-w-sm lg:w-96">
            <Link to="/" className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 flex items-center lg:hidden">
                <BrainCircuit className="w-6 h-6" />
            </Link>

            <div className="text-left mb-10">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">Create Account</h2>
              <p className="mt-2 text-sm text-gray-500">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                  Log in
                </Link>
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm transition-all"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm transition-all"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm transition-all"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <p className="mt-2 text-xs text-gray-500">Must be at least 8 characters long.</p>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-indigo-200 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:-translate-y-0.5"
                >
                  Create Account
                </button>
              </div>
            </form>

             <p className="mt-8 text-center text-xs text-gray-500">
                By signing up, you agree to our <a href="#" className="underline hover:text-gray-900">Terms of Service</a> and <a href="#" className="underline hover:text-gray-900">Privacy Policy</a>.
            </p>
         </div>
      </div>
    </div>
  );
};

export default Signup;