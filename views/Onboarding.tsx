import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearning } from '../context/LearningContext';
import { LearningStyle } from '../types';
import { Check, ArrowRight, BookOpen, Video, Code, Mic } from 'lucide-react';

const Onboarding: React.FC = () => {
  const [step, setStep] = useState(1);
  const [goals, setGoals] = useState<string[]>([]);
  const [customGoal, setCustomGoal] = useState('');
  const [learningStyle, setLearningStyle] = useState<LearningStyle>(LearningStyle.VISUAL);
  const [dailyTime, setDailyTime] = useState(1);
  const [skillLevel, setSkillLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  
  const { completeOnboarding, user } = useLearning();
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else handleFinish();
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFinish = () => {
    completeOnboarding({
      goals: customGoal ? [customGoal, ...goals] : goals,
      learningStyle,
      dailyTime,
      skillLevel
    });
    navigate('/dashboard');
  };

  const toggleGoal = (goal: string) => {
    if (goals.includes(goal)) {
      setGoals(goals.filter(g => g !== goal));
    } else {
      setGoals([...goals, goal]);
    }
  };

  const steps = [
    { title: "Learning Goals", desc: "What do you want to master?" },
    { title: "Learning Style", desc: "How do you learn best?" },
    { title: "Availability", desc: "Set your pace." },
    { title: "Experience", desc: "What's your current level?" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Progress Bar */}
        <div className="bg-gray-100 h-2 w-full">
           <div 
             className="bg-indigo-600 h-full transition-all duration-500 ease-out" 
             style={{ width: `${(step / 4) * 100}%` }}
           ></div>
        </div>

        <div className="p-8 md:p-12">
           <div className="mb-8 text-center">
             <span className="text-indigo-600 font-bold tracking-wide uppercase text-sm">Step {step} of 4</span>
             <h2 className="text-3xl font-bold text-gray-900 mt-2">{steps[step-1].title}</h2>
             <p className="text-gray-500 mt-2">{steps[step-1].desc}</p>
           </div>

           <div className="min-h-[300px]">
             {/* Step 1: Goals */}
             {step === 1 && (
               <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {['Web Development', 'Data Science', 'Machine Learning', 'UX Design', 'Digital Marketing', 'Python'].map(goal => (
                       <button
                         key={goal}
                         onClick={() => toggleGoal(goal)}
                         className={`p-4 rounded-xl border-2 text-left transition-all ${goals.includes(goal) ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-indigo-300'}`}
                       >
                         <div className="flex justify-between items-center">
                           <span className="font-medium">{goal}</span>
                           {goals.includes(goal) && <Check className="w-5 h-5 text-indigo-600" />}
                         </div>
                       </button>
                     ))}
                  </div>
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Or type your own:</label>
                    <input 
                      type="text" 
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="e.g. Astrophysics, Ancient History"
                      value={customGoal}
                      onChange={(e) => setCustomGoal(e.target.value)}
                    />
                  </div>
               </div>
             )}

             {/* Step 2: Learning Style */}
             {step === 2 && (
               <div className="grid grid-cols-1 gap-4">
                 {[
                   { id: LearningStyle.VISUAL, icon: Video, label: 'Visual', desc: 'I learn best with videos, diagrams, and charts.' },
                   { id: LearningStyle.READING, icon: BookOpen, label: 'Reading', desc: 'I prefer textbooks, articles, and documentation.' },
                   { id: LearningStyle.KINESTHETIC, icon: Code, label: 'Kinesthetic', desc: 'I learn by doing, coding, and interactive labs.' },
                   { id: LearningStyle.AUDITORY, icon: Mic, label: 'Auditory', desc: 'I like listening to lectures and podcasts.' },
                 ].map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setLearningStyle(style.id)}
                      className={`flex items-center p-4 rounded-xl border-2 transition-all text-left ${learningStyle === style.id ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                    >
                      <div className={`p-3 rounded-lg mr-4 ${learningStyle === style.id ? 'bg-indigo-200 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                        <style.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900">{style.label}</div>
                        <div className="text-sm text-gray-500">{style.desc}</div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ml-4 ${learningStyle === style.id ? 'border-indigo-600' : 'border-gray-300'}`}>
                          {learningStyle === style.id && <div className="w-3 h-3 bg-indigo-600 rounded-full" />}
                      </div>
                    </button>
                 ))}
               </div>
             )}

             {/* Step 3: Availability */}
             {step === 3 && (
               <div className="space-y-8 py-4">
                 <div className="text-center">
                    <div className="text-6xl font-black text-indigo-600 mb-2">{dailyTime} <span className="text-2xl font-normal text-gray-500">hr/day</span></div>
                    <p className="text-gray-500">How much time can you commit daily?</p>
                 </div>
                 <input 
                   type="range" 
                   min="0.5" 
                   max="5" 
                   step="0.5" 
                   value={dailyTime} 
                   onChange={(e) => setDailyTime(parseFloat(e.target.value))}
                   className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                 />
                 <div className="flex justify-between text-xs text-gray-400 font-medium">
                   <span>30 mins</span>
                   <span>5+ hours</span>
                 </div>
                 <div className="bg-blue-50 p-4 rounded-lg flex items-start">
                   <div className="text-blue-500 mr-2 mt-0.5">ℹ️</div>
                   <p className="text-sm text-blue-800">We'll break down modules into bite-sized chunks that fit your schedule.</p>
                 </div>
               </div>
             )}

             {/* Step 4: Experience */}
             {step === 4 && (
               <div className="grid grid-cols-1 gap-4">
                  {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                    <button
                      key={level}
                      onClick={() => setSkillLevel(level as any)}
                      className={`p-6 rounded-xl border-2 text-center transition-all ${skillLevel === level ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                    >
                      <h3 className={`text-lg font-bold ${skillLevel === level ? 'text-indigo-700' : 'text-gray-900'}`}>{level}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {level === 'Beginner' && "I'm just starting out."}
                        {level === 'Intermediate' && "I know the basics, ready for more."}
                        {level === 'Advanced' && "Challenge me with complex topics."}
                      </p>
                    </button>
                  ))}
               </div>
             )}
           </div>

           <div className="flex justify-between mt-8 pt-8 border-t border-gray-100">
              <button 
                onClick={handleBack}
                disabled={step === 1}
                className="px-6 py-3 text-gray-500 font-medium hover:text-gray-900 disabled:opacity-0"
              >
                Back
              </button>
              <button 
                onClick={handleNext}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center"
              >
                {step === 4 ? 'Generate My Path' : 'Continue'} <ArrowRight className="w-4 h-4 ml-2" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;