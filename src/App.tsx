import React, { useState } from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import { Auth } from './components/Auth';
import { SubjectSelection } from './components/SubjectSelection';
import { InterestAssessment } from './components/InterestAssessment';
import { Dashboard } from './components/Dashboard';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, Compass, User } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from './lib/firebase';

function MainApp() {
  const { user, profile, loading } = useAuth();
  const [step, setStep] = useState<'subjects' | 'interests' | 'dashboard'>('subjects');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  // Determine current step based on profile completeness
  const currentStep = profile?.predictedCareers?.length ? 'dashboard' : step;

  const handleLogout = () => signOut(auth);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <Compass className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold text-gray-900 hidden sm:block">CareerPath</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span className="hidden md:block">{user.email}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors font-medium text-sm"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep === 'subjects' && (
              <SubjectSelection onNext={() => setStep('interests')} />
            )}
            {currentStep === 'interests' && (
              <InterestAssessment onComplete={() => setStep('dashboard')} />
            )}
            {currentStep === 'dashboard' && (
              <Dashboard onRetake={() => setStep('subjects')} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm">
        <p>&copy; 2026 Career Path Finder. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
