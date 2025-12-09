import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, BookOpen, User, Menu, X, BrainCircuit, Moon, Sun } from 'lucide-react';
import { useLearning } from '../../context/LearningContext';
import ChatBot from '../ChatBot';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const { user, darkMode, toggleDarkMode } = useLearning();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Map, label: 'Learning Path', path: '/path' },
    { icon: BookOpen, label: 'Resources', path: '/resources' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto flex flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center h-20 px-8 border-b border-gray-100 dark:border-gray-700/50">
           <BrainCircuit className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mr-3" />
           <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Gemini<span className="text-indigo-600 dark:text-indigo-400">Pro</span></span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* User Card */}
          <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-700 dark:to-gray-700/50 rounded-2xl border border-indigo-100 dark:border-gray-600">
             <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 dark:text-indigo-300 mb-1">Signed in as</div>
             <div className="text-lg font-bold text-gray-900 dark:text-white truncate">{user.name}</div>
             <div className="flex items-center space-x-3 mt-3">
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">XP</span>
                    <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{user.totalXp}</span>
                </div>
                <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Streak</span>
                    <span className="text-sm font-bold text-orange-500">{user.streakDays} Days</span>
                </div>
             </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center px-4 py-3.5 text-sm font-bold rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-indigo-600 dark:hover:text-white'}
                `}
              >
                <item.icon className={`w-5 h-5 mr-3 transition-colors ${ ({isActive}:any) => isActive ? 'text-white' : 'text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-white'}`} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
        
        <div className="p-6 border-t border-gray-100 dark:border-gray-700/50">
          <button 
            onClick={toggleDarkMode}
            className="flex items-center justify-between w-full px-4 py-3 text-sm font-bold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-colors"
          >
            <div className="flex items-center">
                {darkMode ? <Moon className="w-5 h-5 mr-3 text-indigo-400" /> : <Sun className="w-5 h-5 mr-3 text-orange-500" />}
                <span>{darkMode ? 'Dark Mode' : 'Light Mode'}</span>
            </div>
            <div className={`w-8 h-4 rounded-full relative transition-colors ${darkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all shadow-sm ${darkMode ? 'left-4.5 ml-0.5' : 'left-0.5'}`}></div>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 lg:hidden z-20">
           <div className="flex items-center">
             <BrainCircuit className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mr-2" />
             <span className="font-bold text-gray-900 dark:text-white">GeminiPro</span>
           </div>
           <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
           >
             <Menu className="w-6 h-6" />
           </button>
        </header>

        {/* Scrollable Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </main>

        {/* Floating Chat Bot */}
        <ChatBot />
      </div>
    </div>
  );
};

export default Layout;