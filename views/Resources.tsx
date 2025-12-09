import React from 'react';
import { useLearning } from '../context/LearningContext';
import { Play, FileText, Code, ExternalLink, Sparkles, ArrowRight, BookOpen, Map } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Resources: React.FC = () => {
  const { currentPath, generatePath } = useLearning();
  const navigate = useNavigate();

  const suggestions = [
    { title: 'Machine Learning Basics', description: 'Understand neural networks and models.', type: 'Data Science' },
    { title: 'Modern CSS Techniques', description: 'Master Flexbox, Grid, and Animations.', type: 'Web Design' },
    { title: 'Data Structures 101', description: 'Learn arrays, linked lists, and trees.', type: 'CS Fundamentals' },
    { title: 'React Performance', description: 'Optimize rendering and state.', type: 'Frontend' }
  ];

  const handleStartPath = async (topic: string) => {
    // Navigate first to show loading state on path page, or handle loading here.
    // For simplicity, we can trigger generation and navigate.
    await generatePath(topic);
    navigate('/path');
  };

  // Aggregate all resources from the current path
  const allResources = currentPath?.modules.flatMap(m => m.resources) || [];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Resources & Suggestions</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Explore new topics and review your current materials.</p>
      </div>

      {/* Course Suggestions */}
      <section>
        <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Suggested Courses</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {suggestions.map((course, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all flex flex-col justify-between h-full">
                    <div>
                        <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">{course.type}</div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{course.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{course.description}</p>
                    </div>
                    <button 
                        onClick={() => handleStartPath(course.title)}
                        className="w-full py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors flex items-center justify-center"
                    >
                        Start Path <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                </div>
            ))}
        </div>
      </section>

      {/* Current Course Section */}
      {currentPath && (
        <section>
          <div className="flex items-center space-x-2 mb-4">
              <Map className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Current Course</h2>
          </div>
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden group">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                      <div className="text-xs font-bold text-indigo-100 uppercase tracking-wider mb-2">Active Learning Path</div>
                      <h3 className="text-2xl font-bold mb-2">{currentPath.topic}</h3>
                      <p className="text-indigo-100 max-w-xl">
                          Continue your journey to mastery. You have {currentPath.modules.length} modules in this path.
                      </p>
                  </div>
                  <button 
                      onClick={() => navigate('/path')}
                      className="whitespace-nowrap px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-sm flex items-center self-start md:self-center"
                  >
                      View Path <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-purple-700 opacity-20 rounded-full blur-2xl"></div>
          </div>
        </section>
      )}

      {/* Current Library */}
      <section>
         <div className="flex items-center space-x-2 mb-4">
            <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Library</h2>
        </div>
        
         <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
             {allResources.length > 0 ? (
                 <div className="divide-y divide-gray-100 dark:divide-gray-700">
                     {allResources.map((res, i) => (
                         <div key={i} className="p-4 flex flex-col sm:flex-row sm:items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                             <div className="flex items-center flex-1 mb-2 sm:mb-0">
                                <div className={`p-2 rounded-lg mr-4 shrink-0 ${res.type === 'video' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : res.type === 'lab' ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'}`}>
                                    {res.type === 'video' ? <Play className="w-5 h-5" /> : (res.type === 'lab' ? <Code className="w-5 h-5" /> : <FileText className="w-5 h-5" />)}
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{res.title}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{res.type} • {res.duration} {res.completed && '• Completed'}</p>
                                </div>
                             </div>
                             <div className="flex items-center justify-end sm:ml-4">
                                <a 
                                  href={res.url || `https://www.google.com/search?q=${encodeURIComponent(res.title)}`} 
                                  target="_blank" 
                                  rel="noreferrer" 
                                  className="text-sm text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 flex items-center"
                                >
                                    Open <ExternalLink className="w-4 h-4 ml-1" />
                                </a>
                             </div>
                         </div>
                     ))}
                 </div>
             ) : (
                 <div className="p-12 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                        <BookOpen className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400">No resources found. Generate a path to populate your library.</p>
                 </div>
             )}
         </div>
      </section>
    </div>
  );
};

export default Resources;