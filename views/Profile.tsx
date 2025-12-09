import React, { useState } from 'react';
import { useLearning } from '../context/LearningContext';
import { User, Settings, Save, Camera, Mail, Shield, Bell, Award, Zap, BookOpen, Flame, Moon, Sun, Monitor, Smartphone, BrainCircuit } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, darkMode, toggleDarkMode } = useLearning();
  const [activeTab, setActiveTab] = useState<'overview' | 'settings'>('overview');

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn pb-12">
      
      {/* Header Banner & Profile Info */}
      <div className="relative">
        {/* Banner */}
        <div className="h-48 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-3xl shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="absolute bottom-4 right-6 text-white/80 text-xs font-medium uppercase tracking-widest backdrop-blur-sm bg-white/10 px-3 py-1 rounded-full">
                Student Pro
            </div>
        </div>

        {/* Profile Info Card */}
        <div className="relative px-6 -mt-16 flex flex-col md:flex-row items-end md:items-end space-y-4 md:space-y-0 md:space-x-6">
            <div className="relative group">
                <div className="w-32 h-32 rounded-3xl border-4 border-white dark:border-gray-900 bg-white dark:bg-gray-800 shadow-xl overflow-hidden flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <User className="w-16 h-16" />
                </div>
                <button className="absolute bottom-2 right-2 p-2 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-colors opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-200">
                    <Camera className="w-4 h-4" />
                </button>
            </div>
            
            <div className="flex-1 pb-2">
                <h1 className="text-3xl font-black text-gray-900 dark:text-white">{user.name}</h1>
                <p className="text-gray-500 dark:text-gray-400 font-medium flex items-center mt-1">
                    {user.email || 'student@example.com'} • <span className="text-indigo-600 dark:text-indigo-400 ml-1">{user.skillLevel || 'Beginner'}</span>
                </p>
            </div>

            <div className="flex space-x-3 pb-2 w-full md:w-auto">
                <button 
                    onClick={() => setActiveTab('overview')}
                    className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'overview' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                >
                    Overview
                </button>
                <button 
                    onClick={() => setActiveTab('settings')}
                    className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                >
                    Settings
                </button>
            </div>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stats Column */}
            <div className="lg:col-span-2 space-y-8">
                {/* Core Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-indigo-100 transition-colors">
                        <div className="flex items-center space-x-2 text-gray-400 mb-2">
                            <Zap className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase tracking-wider">Total XP</span>
                        </div>
                        <div className="text-2xl font-black text-gray-900 dark:text-white">{user.totalXp.toLocaleString()}</div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-orange-100 transition-colors">
                        <div className="flex items-center space-x-2 text-gray-400 mb-2">
                            <Flame className="w-4 h-4 text-orange-500" />
                            <span className="text-xs font-bold uppercase tracking-wider">Streak</span>
                        </div>
                        <div className="text-2xl font-black text-gray-900 dark:text-white">{user.streakDays} <span className="text-sm font-medium text-gray-400">days</span></div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-blue-100 transition-colors">
                        <div className="flex items-center space-x-2 text-gray-400 mb-2">
                            <BookOpen className="w-4 h-4 text-blue-500" />
                            <span className="text-xs font-bold uppercase tracking-wider">Modules</span>
                        </div>
                        <div className="text-2xl font-black text-gray-900 dark:text-white">12</div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-purple-100 transition-colors">
                        <div className="flex items-center space-x-2 text-gray-400 mb-2">
                            <Award className="w-4 h-4 text-purple-500" />
                            <span className="text-xs font-bold uppercase tracking-wider">Rank</span>
                        </div>
                        <div className="text-2xl font-black text-gray-900 dark:text-white">Top 5%</div>
                    </div>
                </div>

                {/* Activity Graph Placeholder */}
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Learning Activity</h3>
                        <select className="bg-gray-50 dark:bg-gray-700 border-none rounded-lg text-sm text-gray-600 dark:text-gray-300 font-medium px-3 py-1">
                            <option>Last 30 Days</option>
                            <option>This Week</option>
                        </select>
                     </div>
                     <div className="h-48 flex items-end justify-between gap-2">
                        {[40, 65, 30, 80, 55, 90, 45, 60, 75, 50, 85, 95].map((h, i) => (
                            <div key={i} className="w-full bg-indigo-50 dark:bg-indigo-900/20 rounded-t-lg relative group">
                                <div 
                                    className="absolute bottom-0 w-full bg-indigo-500 rounded-t-lg transition-all duration-500 ease-out group-hover:bg-indigo-400"
                                    style={{ height: `${h}%` }}
                                ></div>
                            </div>
                        ))}
                     </div>
                </div>
            </div>

            {/* Badges Column */}
            <div className="space-y-8">
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Achievements</h3>
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { color: 'bg-yellow-100 text-yellow-600', icon: Zap, label: 'Fast Learner' },
                            { color: 'bg-green-100 text-green-600', icon: Check, label: 'Consistent' },
                            { color: 'bg-purple-100 text-purple-600', icon: BrainCircuit, label: 'Brainiac' },
                            { color: 'bg-red-100 text-red-600', icon: Flame, label: 'On Fire' },
                            { color: 'bg-blue-100 text-blue-600', icon: BookOpen, label: 'Scholar' },
                            { color: 'bg-gray-100 text-gray-400', icon: Shield, label: 'Locked' },
                        ].map((badge, idx) => (
                            <div key={idx} className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                                <div className={`w-10 h-10 rounded-full ${badge.color} dark:bg-opacity-20 flex items-center justify-center mb-2`}>
                                    <badge.icon className="w-5 h-5" />
                                </div>
                                <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300 text-center leading-tight">{badge.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-6 shadow-lg text-white relative overflow-hidden">
                     <div className="relative z-10">
                         <h3 className="text-xl font-bold mb-2">Pro Membership</h3>
                         <p className="text-indigo-100 text-sm mb-4">Unlock advanced analytics, unlimited AI generation, and priority support.</p>
                         <button className="w-full py-2 bg-white text-indigo-600 font-bold rounded-xl text-sm hover:bg-indigo-50 transition-colors">
                             Upgrade Now
                         </button>
                     </div>
                     <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
                </div>
            </div>
        </div>
      )}

      {activeTab === 'settings' && (
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="grid md:grid-cols-3 min-h-[500px]">
                  {/* Settings Sidebar */}
                  <div className="p-6 bg-gray-50 dark:bg-gray-800/50 border-r border-gray-100 dark:border-gray-700">
                      <nav className="space-y-1">
                          {[
                              { label: 'General', icon: User, active: true },
                              { label: 'Notifications', icon: Bell, active: false },
                              { label: 'Security', icon: Shield, active: false },
                              { label: 'Appearance', icon: Monitor, active: false },
                          ].map((item, i) => (
                              <button key={i} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${item.active ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50'}`}>
                                  <item.icon className="w-4 h-4" />
                                  <span>{item.label}</span>
                              </button>
                          ))}
                      </nav>
                  </div>

                  {/* Settings Content */}
                  <div className="md:col-span-2 p-8">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">General Settings</h3>
                      
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Display Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                                    <input type="text" defaultValue={user.name} className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                                    <input type="email" defaultValue={user.email || 'student@example.com'} className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Learning Style</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {['Visual', 'Auditory', 'Reading', 'Kinesthetic'].map(style => (
                                    <div key={style} className={`cursor-pointer rounded-xl border-2 px-3 py-2 text-center text-sm font-medium transition-all ${user.learningStyle.includes(style) ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300' : 'border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-gray-300'}`}>
                                        {style}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100 dark:border-gray-700">
                             <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Appearance</h4>
                             <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                 <div className="flex items-center space-x-3">
                                     <div className="p-2 bg-white dark:bg-gray-600 rounded-lg shadow-sm">
                                         {darkMode ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-orange-500" />}
                                     </div>
                                     <div>
                                         <div className="font-medium text-gray-900 dark:text-white">Dark Mode</div>
                                         <div className="text-xs text-gray-500 dark:text-gray-400">Adjust the appearance to reduce eye strain.</div>
                                     </div>
                                 </div>
                                 <button 
                                    onClick={toggleDarkMode}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${darkMode ? 'bg-indigo-600' : 'bg-gray-200'}`}
                                 >
                                     <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                                 </button>
                             </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button className="flex items-center px-6 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-none transition-all font-medium">
                                <Save className="w-4 h-4 mr-2" />
                                Save Changes
                            </button>
                        </div>
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

// Helper Icon for badges
const Check = ({className}:{className?:string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"/></svg>
)

export default Profile;