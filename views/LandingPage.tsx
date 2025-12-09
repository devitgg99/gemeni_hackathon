import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, Zap, BookOpen, Target, CheckCircle, ArrowRight, Play, Code, FileText } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-white pt-16 pb-32">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                <span className="block xl:inline">Learn Smarter,</span>{' '}
                <span className="block text-indigo-600 xl:inline">Not Harder</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Your personalized AI-powered learning assistant. Generate custom study paths, access curated resources, and track your progress in real-time.
              </p>
              <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                <button 
                  onClick={() => navigate('/signup')}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                >
                  Get Started
                </button>
                <button 
                   onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                   className="ml-4 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-indigo-700 bg-indigo-100 hover:bg-indigo-200 transition-colors"
                >
                  Learn More
                </button>
              </div>
            </div>
            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
              <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md overflow-hidden bg-white border border-gray-100 p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center space-x-2 mb-4 border-b pb-4">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                          <Target className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div>
                          <div className="font-bold text-gray-900">My Learning Goal</div>
                          <div className="text-sm text-gray-500">Master React & TypeScript</div>
                      </div>
                  </div>
                  <div className="space-y-4">
                      <div className="flex items-center p-3 bg-green-50 rounded-lg border border-green-100">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                          <div className="flex-1">
                              <div className="text-sm font-medium text-gray-900">Intro to Components</div>
                              <div className="text-xs text-gray-500">Completed</div>
                          </div>
                      </div>
                      <div className="flex items-center p-3 bg-white rounded-lg border border-indigo-200 shadow-sm relative overflow-hidden">
                           <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600"></div>
                           <div className="w-5 h-5 rounded-full border-2 border-indigo-600 mr-3 flex items-center justify-center text-[10px] text-indigo-600 font-bold">2</div>
                           <div className="flex-1">
                              <div className="text-sm font-medium text-gray-900">Hooks & State</div>
                              <div className="text-xs text-indigo-600 font-medium">In Progress</div>
                          </div>
                          <button className="text-xs bg-indigo-600 text-white px-2 py-1 rounded">Resume</button>
                      </div>
                      <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-100 opacity-60">
                           <div className="w-5 h-5 rounded-full border-2 border-gray-300 mr-3"></div>
                           <div className="flex-1">
                              <div className="text-sm font-medium text-gray-500">Advanced Patterns</div>
                          </div>
                      </div>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to master any subject
            </p>
          </div>

          <div className="mt-20">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="pt-6">
                <div className="flow-root bg-gray-50 rounded-lg px-6 pb-8 h-full">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-indigo-500 rounded-md shadow-lg">
                        <BrainCircuit className="h-6 w-6 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">Adaptive Learning Paths</h3>
                    <p className="mt-5 text-base text-gray-500">
                      Our AI analyzes your goals and creates a custom curriculum that evolves as you progress.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <div className="flow-root bg-gray-50 rounded-lg px-6 pb-8 h-full">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-indigo-500 rounded-md shadow-lg">
                        <BookOpen className="h-6 w-6 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">Curated Resources</h3>
                    <p className="mt-5 text-base text-gray-500">
                      Access the best free videos, articles, and interactive labs from around the web, all in one place.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <div className="flow-root bg-gray-50 rounded-lg px-6 pb-8 h-full">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-indigo-500 rounded-md shadow-lg">
                        <Zap className="h-6 w-6 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">Real-time Progress</h3>
                    <p className="mt-5 text-base text-gray-500">
                      Track your XP, streaks, and module completion. Stay motivated with visual analytics.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Course Preview */}
      <div className="bg-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">What you'll learn</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Preview a sample module from our Introduction to Python course.
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-4xl mx-auto border border-gray-200">
             <div className="p-6 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                 <div>
                     <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">Sample Course</span>
                     <h3 className="text-xl font-bold text-gray-900">Introduction to Python</h3>
                 </div>
                 <div className="text-sm text-gray-500">Beginner • 2 Modules</div>
             </div>
             <div className="p-6 divide-y divide-gray-100">
                 <div className="py-4 first:pt-0">
                     <div className="flex items-center justify-between mb-2">
                         <h4 className="text-lg font-medium text-gray-900">Module 1: Getting Started</h4>
                         <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-bold">Active</span>
                     </div>
                     <p className="text-gray-500 text-sm mb-3">Learn syntax, variables, and data types.</p>
                     <div className="flex space-x-3">
                         <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-red-100 text-red-800">
                            <Play className="w-3 h-3 mr-1" /> Video
                         </span>
                         <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-100 text-blue-800">
                            <FileText className="w-3 h-3 mr-1" /> Article
                         </span>
                     </div>
                 </div>
                 <div className="py-4">
                     <div className="flex items-center justify-between mb-2">
                         <h4 className="text-lg font-medium text-gray-900">Module 2: Control Flow</h4>
                         <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full font-bold">Locked</span>
                     </div>
                     <p className="text-gray-500 text-sm mb-3">Master loops and conditionals.</p>
                     <div className="flex space-x-3">
                         <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-purple-100 text-purple-800">
                            <Code className="w-3 h-3 mr-1" /> Lab
                         </span>
                     </div>
                 </div>
             </div>
             <div className="p-4 bg-gray-50 text-center border-t border-gray-200">
                 <button onClick={() => navigate('/signup')} className="text-indigo-600 font-medium hover:text-indigo-800 flex items-center justify-center mx-auto">
                     Unlock full course <ArrowRight className="w-4 h-4 ml-1" />
                 </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;