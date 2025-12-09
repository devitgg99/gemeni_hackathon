import React from 'react';
import { NavLink } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';
import { useLearning } from '../../context/LearningContext';

const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <NavLink to="/" className="flex-shrink-0 flex items-center">
                <BrainCircuit className="w-8 h-8 text-indigo-600 mr-2" />
                <span className="text-xl font-bold tracking-tight">Gemini<span className="text-indigo-600">Pro</span></span>
              </NavLink>
            </div>
            <div className="flex items-center space-x-4">
               <NavLink to="/login" className="text-gray-600 hover:text-gray-900 font-medium px-3 py-2 rounded-md text-sm">Log in</NavLink>
               <NavLink to="/signup" className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">Sign up</NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex justify-center md:order-2 space-x-6">
              <a href="#" className="text-gray-400 hover:text-gray-500">About</a>
              <a href="#" className="text-gray-400 hover:text-gray-500">Features</a>
              <a href="#" className="text-gray-400 hover:text-gray-500">Contact</a>
            </div>
            <div className="mt-8 md:mt-0 md:order-1">
              <p className="text-center text-base text-gray-400">&copy; 2024 GeminiPro Learning. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;