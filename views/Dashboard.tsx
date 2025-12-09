import React, { useState } from 'react';
import { useLearning } from '../context/LearningContext';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { PlayCircle, Award, Clock, ArrowRight, Zap, Target, BookOpen, Calendar, TrendingUp, Sparkles, Lightbulb, Code, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Resource } from '../types';

const Dashboard: React.FC = () => {
  const { user, currentPath, currentModule, getSmartSuggestion, showWelcomeGuide, dismissWelcomeGuide } = useLearning();
  const navigate = useNavigate();
  const suggestion = getSmartSuggestion();

  // Welcome Guide Component
  const WelcomeGuide = () => {
    const [step, setStep] = useState(1);
    
    if (!showWelcomeGuide) return null;

    const tourSteps = [
        {
            title: "Welcome to Your Dashboard!",
            content: "This is your central hub. Track your goals, XP, and daily streak right here.",
            target: "stats-grid",
            position: "top"
        },
        {
            title: "Your Learning Path",
            content: "We've built a custom curriculum for you. Click 'My Path' or 'Continue' to dive into your modules.",
            target: "current-module",
            position: "left"
        },
        {
            title: "Smart Suggestions",
            content: "Gemini AI analyzes your progress and suggests the best next step—whether it's a video, article, or quiz.",
            target: "smart-suggestion",
            position: "right"
        }
    ];

    const currentStepData = tourSteps[step - 1];
    const isLastStep = step === tourSteps.length;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6 relative m-4 border border-indigo-100 dark:border-indigo-900">
                <button 
                    onClick={dismissWelcomeGuide}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
                
                <div className="mb-6 flex justify-center">
                    <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-full">
                        <Sparkles className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{currentStepData.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{currentStepData.content}</p>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex space-x-1">
                        {tourSteps.map((_, idx) => (
                            <div key={idx} className={`w-2 h-2 rounded-full transition-colors ${idx + 1 === step ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`} />
                        ))}
                    </div>
                    <button
                        onClick={() => isLastStep ? dismissWelcomeGuide() : setStep(step + 1)}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-md"
                    >
                        {isLastStep ? "Get Started" : "Next"}
                    </button>
                </div>
            </div>
        </div>
    );
  };

  const progressData = [
    { name: 'Completed', value: currentPath ? currentPath.modules.filter(m => m.status === 'completed' || m.status === 'skipped').length : 0 },
    { name: 'Remaining', value: currentPath ? currentPath.modules.filter(m => m.status !== 'completed' && m.status !== 'skipped').length : 5 },
  ];
  
  const COLORS = ['#4f46e5', '#e2e8f0'];

  const optionalModules = currentPath?.modules.filter(m => m.isOptional && m.status !== 'completed') || [];

  return (
    <div className="space-y-6 relative">
      <WelcomeGuide />
      
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track your progress and keep learning.</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button 
            onClick={() => navigate('/path')}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Zap className="w-4 h-4 mr-2" />
            My Path
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div id="stats-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
           <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
             <Target className="w-6 h-6" />
           </div>
           <div>
             <div className="text-sm text-gray-500 dark:text-gray-400">Current Goal</div>
             <div className="font-semibold text-gray-900 dark:text-white">{user.goals[0] || 'Set a goal'}</div>
           </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
           <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
             <Award className="w-6 h-6" />
           </div>
           <div>
             <div className="text-sm text-gray-500 dark:text-gray-400">Total XP</div>
             <div className="font-semibold text-gray-900 dark:text-white">{user.totalXp}</div>
           </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
           <div className="p-3 bg-orange-50 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
             <Clock className="w-6 h-6" />
           </div>
           <div>
             <div className="text-sm text-gray-500 dark:text-gray-400">Time Spent</div>
             <div className="font-semibold text-gray-900 dark:text-white">12.5 Hrs</div>
           </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
           <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
             <Zap className="w-6 h-6" />
           </div>
           <div>
             <div className="text-sm text-gray-500 dark:text-gray-400">Streak</div>
             <div className="font-semibold text-gray-900 dark:text-white">{user.streakDays} Days</div>
           </div>
        </div>
      </div>

      {/* Smart Suggestion & Daily Summary */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Smart Suggestion */}
        <div id="smart-suggestion" className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl p-6 text-white shadow-lg relative overflow-hidden transition-transform hover:scale-[1.01]">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Sparkles className="w-24 h-24" />
          </div>
          <div className="relative z-10">
             <div className="flex items-center space-x-2 mb-2">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <span className="font-semibold uppercase tracking-wider text-xs text-indigo-100">Smart Recommendation</span>
             </div>
             <h3 className="text-xl font-bold mb-2">
               {suggestion 
                 ? (suggestion.type === 'quiz' ? `Take Quiz: ${suggestion.module?.title}` : `Recommended: ${suggestion.resource?.title}`)
                 : 'All caught up!'}
             </h3>
             <p className="text-indigo-100 text-sm mb-6 max-w-sm">
                {suggestion 
                  ? `Based on your ${user.learningStyle} learning style, we think this is the best next step for you.` 
                  : 'Start a new path or review completed modules.'}
             </p>
             {suggestion && (
               <button 
                  onClick={() => navigate('/path')}
                  className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-indigo-50 transition-colors shadow-sm"
               >
                 {suggestion.type === 'quiz' ? 'Start Quiz' : 'Go to Resource'}
               </button>
             )}
          </div>
        </div>

        {/* Daily Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
           <div className="flex items-center justify-between mb-4">
             <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
               <Calendar className="w-5 h-5 mr-2 text-gray-500" /> Daily Summary
             </h3>
           </div>
           <div className="space-y-4">
             <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                <div className="flex items-center">
                   <div className="w-2 h-2 rounded-full bg-indigo-500 mr-3"></div>
                   <span className="text-sm text-gray-700 dark:text-gray-300">Complete "{currentModule?.title || 'Current Module'}"</span>
                </div>
                <span className="text-xs text-gray-500">~20 min</span>
             </div>
             <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                <div className="flex items-center">
                   <div className="w-2 h-2 rounded-full bg-green-500 mr-3"></div>
                   <span className="text-sm text-gray-700 dark:text-gray-300">Daily Quiz</span>
                </div>
                <span className="text-xs text-gray-500">5 min</span>
             </div>
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Current Progress */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Module Card */}
          <div id="current-module" className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Current Module</h2>
              {currentModule?.isOptional && <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-bold">Optional</span>}
            </div>
            <div className="p-6">
              {currentModule ? (
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase mb-1">
                      {currentModule.difficulty}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{currentModule.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2">{currentModule.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center"><PlayCircle className="w-4 h-4 mr-1"/> {currentModule.resources.filter(r => r.completed).length}/{currentModule.resources.length} Done</span>
                      <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> ~45 mins</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate('/path')}
                    className="flex-shrink-0 inline-flex items-center px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                  >
                    Continue <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400 mb-4">No active path. Generate one to get started!</p>
                  <button 
                    onClick={() => navigate('/path')}
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    Generate Path
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Performance Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
             <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Performance History</h2>
                <TrendingUp className="w-5 h-5 text-green-500" />
             </div>
             <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={user.quizHistory}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" strokeOpacity={0.2} />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', backgroundColor: '#1f2937', color: '#fff'}}
                  />
                  <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Col: Path & Pie */}
        <div className="space-y-6">
           {/* Completion Pie */}
           <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Path Completion</h2>
            <div className="h-48 flex items-center justify-center relative">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={progressData}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={80}
                     fill="#8884d8"
                     paddingAngle={5}
                     dataKey="value"
                     stroke="none"
                   >
                     {progressData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                 </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {currentPath 
                        ? Math.round((progressData[0].value / (progressData[0].value + progressData[1].value || 1)) * 100)
                        : 0}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Completed</div>
                  </div>
               </div>
            </div>
          </div>

          {/* Optional Enrichment */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
             <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Enrichment Options</h2>
             {optionalModules.length > 0 ? (
               <div className="space-y-4">
                  {optionalModules.map(mod => (
                    <div key={mod.id} className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                       <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-yellow-200 dark:bg-yellow-800 flex items-center justify-center text-yellow-700 dark:text-yellow-300">
                         <Sparkles className="w-4 h-4" />
                       </div>
                       <div>
                         <div className="text-sm font-medium text-gray-900 dark:text-white">{mod.title}</div>
                         <div className="text-xs text-gray-500 dark:text-gray-400">Optional • {mod.difficulty}</div>
                       </div>
                    </div>
                  ))}
               </div>
             ) : (
               <p className="text-sm text-gray-500">No optional modules available right now.</p>
             )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;