import React from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../AuthContext';
import { CAREERS, QUESTIONS } from '../types';
import { RefreshCcw, BookOpen, Target, Briefcase, ExternalLink } from 'lucide-react';

export function Dashboard({ onRetake }: { onRetake: () => void }) {
  const { profile } = useAuth();

  if (!profile) return null;

  const predictedCareerDetails = profile.predictedCareers.map(name => 
    CAREERS.find(c => c.name === name)
  ).filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Your Career Dashboard</h2>
          <p className="text-gray-600">Based on your unique profile and interests</p>
        </div>
        <button
          onClick={onRetake}
          className="flex items-center gap-2 bg-white border-2 border-indigo-600 text-indigo-600 px-6 py-2 rounded-full font-bold hover:bg-indigo-50 transition-all"
        >
          <RefreshCcw className="w-4 h-4" />
          Retake Assessment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Summary */}
        <div className="space-y-6">
          <section className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-4 text-indigo-600">
              <BookOpen className="w-5 h-5" />
              <h3 className="font-bold text-lg">Selected Subjects</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.selectedSubjects.map(subject => (
                <span key={subject} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium">
                  {subject}
                </span>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-4 text-indigo-600">
              <Target className="w-5 h-5" />
              <h3 className="font-bold text-lg">Interest Profile</h3>
            </div>
            <div className="space-y-3">
              {Object.entries(profile.interestResponses).map(([id, response]) => {
                const question = QUESTIONS.find(q => q.id === id);
                return (
                  <div key={id} className="text-sm">
                    <p className="text-gray-500 mb-1">{question?.text}</p>
                    <p className="font-semibold text-gray-900">{response}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Career Predictions */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-indigo-600" />
            Recommended Career Paths
          </h3>
          
          <div className="grid grid-cols-1 gap-4">
            {predictedCareerDetails.map((career, idx) => (
              <motion.div
                key={career!.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-1">{career!.name}</h4>
                    <p className="text-gray-600">{career!.description}</p>
                  </div>
                  <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                    {idx === 0 ? 'Top Match' : `Match #${idx + 1}`}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {career!.subjects.map(s => (
                    <span key={s} className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {s}
                    </span>
                  ))}
                </div>

                <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                  Explore Career
                  <ExternalLink className="w-4 h-4" />
                </button>
              </motion.div>
            ))}

            {predictedCareerDetails.length === 0 && (
              <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                <p className="text-gray-500">No specific matches found. Try selecting more subjects or interests!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
