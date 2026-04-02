import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUESTIONS } from '../types';
import { useAuth } from '../AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { predictCareers } from '../lib/prediction';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export function InterestAssessment({ onComplete }: { onComplete: () => void }) {
  const { user, profile, refreshProfile } = useAuth();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>(profile?.interestResponses || {});
  const [loading, setLoading] = useState(false);

  const currentQuestion = QUESTIONS[currentIdx];

  const handleAnswer = (answer: string) => {
    setResponses(prev => ({ ...prev, [currentQuestion.id]: answer }));
  };

  const handleNext = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const handleFinish = async () => {
    if (!user || !profile) return;
    setLoading(true);
    try {
      const predicted = predictCareers(profile.selectedSubjects, responses);
      await updateDoc(doc(db, 'users', user.uid), {
        interestResponses: responses,
        predictedCareers: predicted,
        updatedAt: new Date().toISOString()
      });
      await refreshProfile();
      onComplete();
    } catch (error) {
      console.error("Error finishing assessment:", error);
    } finally {
      setLoading(false);
    }
  };

  const progress = ((currentIdx + 1) / QUESTIONS.length) * 100;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-indigo-600">Question {currentIdx + 1} of {QUESTIONS.length}</span>
          <span className="text-sm font-medium text-gray-500">{Math.round(progress)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div 
            className="bg-indigo-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">{currentQuestion.text}</h3>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all font-medium ${
                  responses[currentQuestion.id] === option
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-gray-100 hover:border-indigo-200 text-gray-700'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between items-center">
        <button
          onClick={handlePrev}
          disabled={currentIdx === 0}
          className="flex items-center gap-2 text-gray-600 font-medium disabled:opacity-0"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>

        {currentIdx === QUESTIONS.length - 1 ? (
          <button
            onClick={handleFinish}
            disabled={!responses[currentQuestion.id] || loading}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all flex items-center gap-2 disabled:opacity-50 shadow-lg"
          >
            {loading ? 'Analyzing...' : 'See Results'}
            <Sparkles className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={!responses[currentQuestion.id]}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all flex items-center gap-2 disabled:opacity-50 shadow-lg"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
