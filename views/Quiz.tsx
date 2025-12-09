import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useLearning } from '../context/LearningContext';
import { generateQuiz } from '../services/geminiService';
import { Quiz, Question } from '../types';
import { CheckCircle, XCircle, ArrowRight, Loader2, AlertCircle, Timer } from 'lucide-react';

const QuizView: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { updateModuleStatus } = useLearning();
  
  // Use state from navigation or defaults
  const { moduleTitle, difficulty } = location.state as { moduleTitle: string, difficulty: string } || { moduleTitle: 'General', difficulty: 'Beginner' };

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]); // Store index of answer per question
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const generatedQuiz = await generateQuiz(moduleTitle, difficulty);
        setQuiz(generatedQuiz);
        setSelectedAnswers(new Array(generatedQuiz.questions.length).fill(-1));
      } catch (error) {
        console.error("Error loading quiz", error);
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, [moduleTitle, difficulty]);

  useEffect(() => {
    if (loading || showResult || !quiz) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          calculateScore(); // Auto-submit
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, showResult, quiz]);

  const handleAnswerSelect = (optionIndex: number) => {
    if (showResult) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (quiz && currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateScore();
    }
  };

  const calculateScore = () => {
    if (!quiz) return;
    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswerIndex) {
        correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / quiz.questions.length) * 100);
    setScore(finalScore);
    setShowResult(true);
    
    // Update context
    if (moduleId) {
      updateModuleStatus(moduleId, 'completed', finalScore);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <Loader2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Generating Assessment...</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Creating custom questions based on the module content.</p>
      </div>
    );
  }

  if (!quiz) {
     return <div className="text-center p-8 text-red-500">Failed to load quiz. Please try again.</div>;
  }

  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="bg-indigo-600 dark:bg-indigo-700 p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
          <div className="text-6xl font-black mb-4">{score}%</div>
          <p className="opacity-90">
            {score >= 70 ? "Excellent work! You've mastered this module." : "Good effort! Review the materials and try again."}
          </p>
        </div>
        
        <div className="p-8 space-y-6">
           <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b dark:border-gray-700 pb-2">Review</h3>
           {quiz.questions.map((q, idx) => (
             <div key={q.id} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
               <div className="flex items-start gap-3">
                 {selectedAnswers[idx] === q.correctAnswerIndex 
                   ? <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> 
                   : <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                 }
                 <div>
                   <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">{q.text}</p>
                   <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Your answer: <span className={selectedAnswers[idx] === q.correctAnswerIndex ? 'text-green-600 dark:text-green-400 font-medium' : 'text-red-600 dark:text-red-400 font-medium'}>{selectedAnswers[idx] !== -1 ? q.options[selectedAnswers[idx]] : 'Skipped'}</span></p>
                   {selectedAnswers[idx] !== q.correctAnswerIndex && (
                     <p className="text-sm text-green-700 dark:text-green-300 mb-2">Correct answer: <span className="font-medium">{q.options[q.correctAnswerIndex]}</span></p>
                   )}
                   <div className="text-xs bg-indigo-50 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 p-2 rounded">
                     <strong>Explanation:</strong> {q.explanation}
                   </div>
                 </div>
               </div>
             </div>
           ))}
           
           <button 
             onClick={() => navigate('/path')}
             className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors"
           >
             Return to Learning Path
           </button>
        </div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
          <div className={`flex items-center text-sm font-bold ${timeLeft < 60 ? 'text-red-500' : 'text-indigo-600 dark:text-indigo-400'}`}>
            <Timer className="w-4 h-4 mr-1" />
            {formatTime(timeLeft)}
          </div>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div className="bg-indigo-600 dark:bg-indigo-500 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{currentQuestion.text}</h2>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswerSelect(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200
                  ${selectedAnswers[currentQuestionIndex] === idx 
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-200' 
                    : 'border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-500/50 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }
                `}
              >
                <div className="flex items-center">
                  <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center shrink-0
                    ${selectedAnswers[currentQuestionIndex] === idx ? 'border-indigo-600 dark:border-indigo-400' : 'border-gray-300 dark:border-gray-600'}
                  `}>
                    {selectedAnswers[currentQuestionIndex] === idx && <div className="w-3 h-3 bg-indigo-600 dark:bg-indigo-400 rounded-full" />}
                  </div>
                  {option}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 px-8 py-4 flex justify-between items-center border-t border-gray-100 dark:border-gray-700">
           <button 
             onClick={() => {
                if(currentQuestionIndex > 0) setCurrentQuestionIndex(prev => prev - 1);
             }}
             disabled={currentQuestionIndex === 0}
             className="text-gray-500 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-white disabled:opacity-50"
           >
             Previous
           </button>
           
           <button
             onClick={handleNext}
             disabled={selectedAnswers[currentQuestionIndex] === -1}
             className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
           >
             {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
             <ArrowRight className="w-4 h-4 ml-2" />
           </button>
        </div>
      </div>
    </div>
  );
};

export default QuizView;