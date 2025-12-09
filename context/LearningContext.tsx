import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, LearningPath, LearningStyle, Module, Resource } from '../types';
import * as GeminiService from '../services/geminiService';

interface LearningContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  currentPath: LearningPath | null;
  loading: boolean;
  error: string | null;
  darkMode: boolean;
  showWelcomeGuide: boolean;
  toggleDarkMode: () => void;
  login: (email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  completeOnboarding: (data: Partial<UserProfile>) => void;
  dismissWelcomeGuide: () => void;
  generatePath: (topic: string) => Promise<void>;
  updateModuleStatus: (moduleId: string, status: Module['status'], score?: number) => void;
  toggleResourceCompletion: (moduleId: string, resourceId: string) => void;
  skipModule: (moduleId: string) => void;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  currentModule: Module | undefined;
  getSmartSuggestion: () => { type: string; resource?: Resource; module?: Module } | null;
}

const defaultUser: UserProfile = {
  name: '',
  learningStyle: LearningStyle.VISUAL,
  streakDays: 0,
  totalXp: 0,
  goals: [],
  quizHistory: []
};

// Mock initial course for demo purposes
const SAMPLE_COURSE: LearningPath = {
  id: "CS101",
  topic: "Introduction to Programming (CS101)",
  modules: [
    {
      id: "M1",
      title: "Getting Started with Python",
      description: "Learn the basics of Python syntax, variables, and data types.",
      difficulty: "Beginner",
      status: "active",
      isOptional: false,
      quizTaken: false,
      resources: [
        { id: "R1", title: "Python Basics - Video", type: "video", duration: "10 min", url: "https://www.youtube.com/watch?v=rfscVS0vtbw", content: "A comprehensive intro to Python." },
        { id: "R2", title: "Python Basics - OpenStax Text", type: "article", duration: "15 min", url: "https://openstax.org/books/introduction-to-computer-science", content: "Read Chapter 1: Introduction." }
      ]
    },
    {
      id: "M2",
      title: "Control Structures",
      description: "Master loops and conditional statements to control program flow.",
      difficulty: "Intermediate",
      status: "locked",
      isOptional: false,
      quizTaken: false,
      resources: [
        { id: "R3", title: "Loops in Python - Video", type: "video", duration: "12 min", url: "https://www.youtube.com/watch?v=6iF8Xb7Z3wQ", content: "Visualizing for-loops and while-loops." },
        { id: "R4", title: "Interactive Python Lab", type: "lab", duration: "20 min", url: "https://replit.com/@user/python-loops", content: "Solve 3 coding challenges using loops." }
      ]
    }
  ]
};

const LearningContext = createContext<LearningContextType | undefined>(undefined);

export const LearningProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [currentPath, setCurrentPath] = useState<LearningPath | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const login = (email: string) => {
    // Mock login logic
    setUser(prev => ({ ...prev, email, name: email.split('@')[0] }));
    setIsAuthenticated(true);
    // Assume if they log in, they might have onboarded (for demo we check valid profile fields)
    if (user.goals.length > 0) {
      setHasOnboarded(true);
      // Don't show guide for returning users by default, unless specific logic added
      setShowWelcomeGuide(false);
    }
  };

  const signup = (name: string, email: string) => {
    setUser({ ...defaultUser, name, email });
    setIsAuthenticated(true);
    setHasOnboarded(false); // Force onboarding for new signups
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(defaultUser);
    setCurrentPath(null);
  };

  const completeOnboarding = (data: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...data }));
    setHasOnboarded(true);
    setShowWelcomeGuide(true); // Show guide after onboarding
    
    // Optionally generate initial path based on first goal
    if (data.goals && data.goals.length > 0) {
      generatePath(data.goals[0]);
    } else {
        // Fallback to sample course if no goals for some reason
        setCurrentPath(SAMPLE_COURSE);
    }
  };

  const dismissWelcomeGuide = () => {
    setShowWelcomeGuide(false);
  };

  const generatePath = async (topic: string) => {
    setLoading(true);
    setError(null);
    try {
      const path = await GeminiService.generateLearningPath(topic, user.learningStyle);
      setCurrentPath(path);
    } catch (err) {
      setError("Failed to generate learning path. Please check your API key.");
      // Fallback to sample on error for demo
      setCurrentPath(SAMPLE_COURSE);
    } finally {
      setLoading(false);
    }
  };

  const updateModuleStatus = (moduleId: string, status: Module['status'], score?: number) => {
    if (!currentPath) return;

    if (score !== undefined) {
        const module = currentPath.modules.find(m => m.id === moduleId);
        if (module) {
            setUser(prev => ({
                ...prev,
                quizHistory: [...prev.quizHistory, {
                    date: new Date().toISOString().split('T')[0],
                    score: score,
                    moduleTitle: module.title
                }],
                totalXp: prev.totalXp + (status === 'completed' ? 100 : 0) + (score * 5)
            }));
        }
    }

    setCurrentPath(prev => {
      if (!prev) return null;
      
      const newModules = prev.modules.map((m) => {
        if (m.id === moduleId) {
          return { ...m, status, score, quizTaken: score !== undefined };
        }
        return m;
      });

      if (status === 'completed' || status === 'skipped') {
         const currentIndex = newModules.findIndex(m => m.id === moduleId);
         if (currentIndex !== -1 && currentIndex + 1 < newModules.length) {
             newModules[currentIndex + 1].status = 'active';
         }
      }

      return { ...prev, modules: newModules };
    });
  };

  const toggleResourceCompletion = (moduleId: string, resourceId: string) => {
    if (!currentPath) return;
    setCurrentPath(prev => {
      if (!prev) return null;
      return {
        ...prev,
        modules: prev.modules.map(m => {
          if (m.id !== moduleId) return m;
          return {
            ...m,
            resources: m.resources.map(r => r.id === resourceId ? { ...r, completed: !r.completed } : r)
          };
        })
      };
    });
  };

  const skipModule = (moduleId: string) => {
    updateModuleStatus(moduleId, 'skipped');
  };

  const currentModule = currentPath?.modules.find(m => m.status === 'active') || currentPath?.modules.find(m => m.status !== 'completed' && m.status !== 'skipped');

  const getSmartSuggestion = () => {
    if (!currentModule) return null;
    const preferredType = user.learningStyle === LearningStyle.VISUAL || user.learningStyle === LearningStyle.AUDITORY ? 'video' : 
                          user.learningStyle === LearningStyle.KINESTHETIC ? 'lab' : 'article';
    const suggestedResource = currentModule.resources.find(r => !r.completed && r.type === preferredType);
    if (suggestedResource) return { type: 'resource', resource: suggestedResource, module: currentModule };
    const anyResource = currentModule.resources.find(r => !r.completed);
    if (anyResource) return { type: 'resource', resource: anyResource, module: currentModule };
    if (!currentModule.quizTaken) return { type: 'quiz', module: currentModule };
    return null;
  };

  return (
    <LearningContext.Provider value={{ 
      user, 
      isAuthenticated,
      hasOnboarded,
      currentPath, 
      loading, 
      error, 
      darkMode,
      showWelcomeGuide,
      toggleDarkMode,
      login,
      signup,
      logout,
      completeOnboarding,
      dismissWelcomeGuide,
      generatePath, 
      updateModuleStatus,
      toggleResourceCompletion,
      skipModule,
      setUser,
      currentModule,
      getSmartSuggestion
    }}>
      {children}
    </LearningContext.Provider>
  );
};

export const useLearning = () => {
  const context = useContext(LearningContext);
  if (!context) throw new Error("useLearning must be used within a LearningProvider");
  return context;
};