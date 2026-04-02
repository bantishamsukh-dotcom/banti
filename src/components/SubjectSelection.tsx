import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SUBJECTS } from '../types';
import { useAuth } from '../AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export function SubjectSelection({ onNext }: { onNext: () => void }) {
  const { user, profile, refreshProfile } = useAuth();
  const [selected, setSelected] = useState<string[]>(profile?.selectedSubjects || []);
  const [loading, setLoading] = useState(false);

  const toggleSubject = (subject: string) => {
    setSelected(prev => 
      prev.includes(subject) 
        ? prev.filter(s => s !== subject) 
        : [...prev, subject]
    );
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        selectedSubjects: selected,
        updatedAt: new Date().toISOString()
      });
      await refreshProfile();
      onNext();
    } catch (error) {
      console.error("Error saving subjects:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Select Your Subjects</h2>
        <p className="text-gray-600 text-lg">Choose the subjects you've studied or are interested in.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
        {SUBJECTS.map((subject) => (
          <motion.button
            key={subject}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleSubject(subject)}
            className={`p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
              selected.includes(subject)
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                : 'border-gray-200 hover:border-indigo-300 text-gray-700'
            }`}
          >
            <span className="font-medium">{subject}</span>
            {selected.includes(subject) && <CheckCircle2 className="w-5 h-5" />}
          </motion.button>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleSave}
          disabled={selected.length === 0 || loading}
          className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          {loading ? 'Saving...' : 'Continue to Interests'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
