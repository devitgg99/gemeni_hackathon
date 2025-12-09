import React, { useState } from 'react';
import { useLearning } from '../context/LearningContext';
import { CheckCircle, Lock, Play, FileText, Code, ChevronDown, ChevronUp, BrainCircuit, Loader2, Filter, ExternalLink, X, FastForward, Square, CheckSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Resource } from '../types';

const LearningPathView: React.FC = () => {
  const { currentPath, generatePath, loading, error, toggleResourceCompletion, skipModule, user } = useLearning();
  const [topicInput, setTopicInput] = useState('');
  const [expandedModule, setExpandedModule] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'video' | 'article' | 'lab'>('all');
  const [viewingResource, setViewingResource] = useState<{ resource: Resource; moduleId: string } | null>(null);
  const [acceleratedMode, setAcceleratedMode] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim()) return;
    await generatePath(topicInput);
  };

  const toggleExpand = (id: string) => {
    setExpandedModule(expandedModule === id ? null : id);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'article': return <FileText className="w-4 h-4" />;
      case 'lab': return <Code className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
        <Loader2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Generating your personalized path...</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Gemini is curating free educational resources and structuring modules.</p>
      </div>
    );
  }

  if (!currentPath) {
    return (
      <div className="max-w-xl mx-auto mt-12 text-center px-4">
        {/* Empty state handled in context initial state now, but kept as fallback */}
      </div>
    );
  }

  // Filter out optional modules if accelerated mode is on
  const displayedModules = acceleratedMode 
    ? currentPath.modules.filter(m => !m.isOptional) 
    : currentPath.modules;

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{currentPath.topic}</h1>
           <p className="text-gray-500 dark:text-gray-400">Your personalized roadmap to mastery.</p>
        </div>
        <div className="flex items-center space-x-3 flex-wrap gap-y-2">
           <label className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
             <input type="checkbox" checked={acceleratedMode} onChange={(e) => setAcceleratedMode(e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500" />
             <span className="flex items-center"><FastForward className="w-4 h-4 mr-1 text-orange-500" /> Fast Track</span>
           </label>
          <div className="relative">
            <select 
              className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
            >
              <option value="all">All Resources</option>
              <option value="video">Videos</option>
              <option value="article">Articles</option>
              <option value="lab">Labs</option>
            </select>
            <Filter className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>
          <button 
            onClick={() => { setTopicInput(''); window.location.reload(); }}
            className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
          >
            New Path
          </button>
        </div>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 dark:before:via-gray-700 before:to-transparent">
        {displayedModules.map((module, index) => {
          const isActive = module.status === 'active';
          const isCompleted = module.status === 'completed' || module.status === 'skipped';
          const isLocked = module.status === 'locked';
          const isOptional = module.isOptional;
          const isExpanded = expandedModule === module.id || (isActive && expandedModule === null);

          // Filter resources
          const visibleResources = filterType === 'all' 
            ? module.resources 
            : module.resources.filter(r => r.type === filterType);

          return (
            <div key={module.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              {/* Timeline Icon */}
              <div className={`
                flex items-center justify-center w-10 h-10 rounded-full border-4 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors
                ${isCompleted ? 'bg-green-500 border-green-100 dark:border-green-900 text-white' : ''}
                ${isActive && !isOptional ? 'bg-white dark:bg-gray-900 border-indigo-500 text-indigo-600 dark:text-indigo-400 shadow-md ring-4 ring-indigo-50 dark:ring-indigo-900/50' : ''}
                ${isActive && isOptional ? 'bg-white dark:bg-gray-900 border-yellow-500 text-yellow-600 dark:text-yellow-400 shadow-md ring-4 ring-yellow-50 dark:ring-yellow-900/50' : ''}
                ${isLocked ? 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400' : ''}
              `}>
                {isCompleted ? <CheckCircle className="w-5 h-5" /> : (isLocked ? <Lock className="w-5 h-5" /> : <div className={`w-3 h-3 rounded-full ${isOptional ? 'bg-yellow-500' : 'bg-indigo-600'}`} />)}
              </div>

              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4">
                 <div className={`
                   bg-white dark:bg-gray-800 rounded-xl shadow-sm border transition-all duration-300 relative
                   ${isActive && !isOptional ? 'border-indigo-500 ring-1 ring-indigo-500 shadow-md' : ''}
                   ${isActive && isOptional ? 'border-yellow-500 ring-1 ring-yellow-500 shadow-md' : ''}
                   ${isLocked ? 'border-gray-200 dark:border-gray-700 opacity-70 dark:opacity-50' : 'border-gray-200 dark:border-gray-700'}
                 `}>
                    {/* Optional Badge */}
                    {isOptional && !isLocked && (
                        <div className="absolute -top-2.5 right-4 px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs font-bold rounded-full uppercase tracking-wider">
                            Optional Enrichment
                        </div>
                    )}

                    <div 
                      className="p-4 cursor-pointer flex items-center justify-between"
                      onClick={() => !isLocked && toggleExpand(module.id)}
                    >
                      <div>
                         <div className="flex items-center space-x-2 mb-1">
                           <span className={`
                             text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider
                             ${module.difficulty === 'Beginner' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : ''}
                             ${module.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : ''}
                             ${module.difficulty === 'Advanced' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : ''}
                           `}>
                             {module.difficulty}
                           </span>
                           {module.score && <span className="text-xs text-green-600 dark:text-green-400 font-bold">Score: {module.score}%</span>}
                           {module.status === 'skipped' && <span className="text-xs text-gray-500 font-bold">SKIPPED</span>}
                         </div>
                         <h3 className="text-lg font-bold text-gray-900 dark:text-white">{module.title}</h3>
                      </div>
                      {!isLocked && (isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />)}
                    </div>
                    
                    {/* Expanded Content */}
                    {isExpanded && !isLocked && (
                      <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 pt-4 animate-fadeIn">
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{module.description}</p>
                        
                        <div className="space-y-2 mb-4">
                          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            Resources {filterType !== 'all' && `(${filterType})`}
                          </h4>
                          {visibleResources.length === 0 && <p className="text-xs text-gray-500 italic">No {filterType} resources in this module.</p>}
                          {visibleResources.map((res, i) => (
                            <div key={i} className="flex items-start justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 border border-transparent hover:border-gray-200 dark:hover:border-gray-600 transition-colors group/item">
                              <div className="flex items-start flex-1 cursor-pointer" onClick={() => setViewingResource({ resource: res, moduleId: module.id })}>
                                <div className={`p-2 rounded-md mr-3 mt-0.5 ${res.type === 'video' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : res.type === 'lab' ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'}`}>
                                    {getIcon(res.type)}
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-medium text-gray-900 dark:text-white flex items-center">
                                    <span className={`truncate mr-2 ${res.completed ? 'line-through text-gray-400' : ''}`}>{res.title}</span>
                                    <ExternalLink className="w-3 h-3 text-gray-400 opacity-0 group-hover/item:opacity-100" />
                                    </div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{res.duration} • {res.type}</div>
                                </div>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); toggleResourceCompletion(module.id, res.id); }}
                                className={`ml-2 text-gray-400 hover:text-green-600 transition-colors ${res.completed ? 'text-green-500' : ''}`}
                                title="Mark as completed"
                              >
                                {res.completed ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 pt-2">
                            {/* Skip Button for optional modules */}
                           {(isActive || isOptional) && !isCompleted && (
                               <button
                                onClick={() => skipModule(module.id)}
                                className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                               >
                                Skip
                               </button>
                           )}
                           
                           <button 
                             disabled={module.quizTaken}
                             onClick={(e) => {
                               e.stopPropagation();
                               navigate(`/quiz/${module.id}`, { state: { moduleTitle: module.title, difficulty: module.difficulty } });
                             }}
                             className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors
                               ${module.quizTaken 
                                 ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 cursor-default'
                                 : 'bg-indigo-600 text-white hover:bg-indigo-700'}
                             `}
                           >
                             {module.quizTaken ? 'Module Completed' : 'Take Assessment'}
                           </button>
                        </div>
                      </div>
                    )}
                 </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Resource Viewer Modal */}
      {viewingResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
                {getIcon(viewingResource.resource.type)}
                <span className="ml-2">{viewingResource.resource.title}</span>
              </h3>
              <button onClick={() => setViewingResource(null)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-500 dark:text-gray-400">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-0 bg-gray-100 dark:bg-black">
              {viewingResource.resource.type === 'video' ? (
                <div className="aspect-video w-full flex items-center justify-center bg-black text-white">
                  {/* Simulate embed */}
                  <div className="text-center p-8">
                     <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                     <p>Video Embed Simulation</p>
                     <p className="text-sm text-gray-400 mt-2">Searching YouTube for: "{viewingResource.resource.title}"</p>
                  </div>
                </div>
              ) : (
                <div className="p-8 prose dark:prose-invert max-w-none">
                  <h4>{viewingResource.resource.type === 'lab' ? 'Interactive Lab' : 'Article Content'}</h4>
                  <p>{viewingResource.resource.content}</p>
                  <p className="mt-4 text-sm text-gray-500">
                    In a real application, this would embed a PDF viewer, an iframe to CodeSandbox, or the full article text.
                  </p>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 flex justify-between items-center">
               <button 
                onClick={() => {
                    toggleResourceCompletion(viewingResource.moduleId, viewingResource.resource.id);
                    setViewingResource(null);
                }}
                className="text-gray-600 dark:text-gray-300 text-sm hover:text-indigo-600 dark:hover:text-indigo-400"
               >
                 Close & Mark Complete
               </button>
              <a href={`https://www.google.com/search?q=${encodeURIComponent(viewingResource.resource.title)}`} target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:underline flex items-center">
                Open in new tab <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningPathView;