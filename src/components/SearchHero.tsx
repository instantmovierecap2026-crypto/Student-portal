import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, GraduationCap, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import { getStudentById, getResultsByStudentId } from '../services/api';
import { Student, Result } from '../types';
import { ResultCard } from './ResultCard';

export const SearchHero: React.FC = () => {
  const [studentId, setStudentId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [studentData, setStudentData] = useState<{ student: Student; results: Result[] } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId.trim()) return;

    setLoading(true);
    setError(null);
    setStudentData(null);

    try {
      const student = await getStudentById(studentId.trim().toUpperCase());
      if (!student) {
        setError('No student found with this ID. Please check and try again.');
        return;
      }

      const results = await getResultsByStudentId(studentId.trim().toUpperCase());
      if (results.length === 0) {
        setError('Results have not been published yet.');
        return;
      }

      setStudentData({ student, results });
    } catch (err) {
      setError('An error occurred while fetching results. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setStudentData(null);
    setStudentId('');
    setError(null);
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-start px-4 py-12 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait">
        {!studentData ? (
          <motion.div
            key="search"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex w-full max-w-2xl flex-col items-center text-center"
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-2xl shadow-blue-600/30"
            >
              <GraduationCap size={44} />
            </motion.div>
            
            <h2 className="mb-4 text-4xl font-black tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Check Your Results
            </h2>
            <p className="mb-12 text-lg text-gray-600 dark:text-gray-400">
              Access your academic records for Chercher Secondary School using your unique Student ID.
            </p>

            <form onSubmit={handleSearch} className="w-full">
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Enter Student ID (e.g. ST4959)"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="h-20 w-full rounded-3xl border-2 border-gray-200 bg-white px-8 pl-16 text-xl font-bold text-gray-900 shadow-xl transition-all focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100 group-hover:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-900/20"
                  autoFocus
                />
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600" size={28} />
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-3 top-3 h-14 rounded-2xl bg-blue-600 px-8 text-lg font-bold text-white shadow-lg transition-all hover:bg-blue-700 active:scale-95 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" size={24} /> : 'Search'}
                </button>
              </div>
            </form>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 dark:bg-red-900/20 dark:text-red-400"
              >
                <AlertCircle size={18} />
                {error}
              </motion.div>
            )}

            <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white/50 p-4 dark:border-gray-800 dark:bg-gray-900/50">
                <p className="text-sm font-bold text-gray-900 dark:text-white">Secure</p>
                <p className="text-xs text-gray-500">Encrypted transmission</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white/50 p-4 dark:border-gray-800 dark:bg-gray-900/50">
                <p className="text-sm font-bold text-gray-900 dark:text-white">Instant</p>
                <p className="text-xs text-gray-500">Real-time database</p>
              </div>
              <div className="hidden rounded-2xl border border-gray-200 bg-white/50 p-4 dark:border-gray-800 dark:bg-gray-900/50 sm:block">
                <p className="text-sm font-bold text-gray-900 dark:text-white">Official</p>
                <p className="text-xs text-gray-500">Verified by registrar</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex w-full flex-col items-center"
          >
            <div className="mb-8 flex w-full max-w-5xl justify-start">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-gray-600 shadow-sm transition-all hover:bg-gray-50 hover:text-blue-600 dark:bg-gray-950 dark:text-gray-400 dark:hover:bg-gray-900"
              >
                <ArrowLeft size={18} />
                New Search
              </button>
            </div>
            <ResultCard student={studentData.student} results={studentData.results} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
