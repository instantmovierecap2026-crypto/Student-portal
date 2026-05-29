import React from 'react';
import { motion } from 'motion/react';
import { FileDown, Award, TrendingUp, UserCheck } from 'lucide-react';
import { Result, Student } from '../types';
import { generateTranscriptPDF } from '../utils/pdfGenerator';

interface ResultCardProps {
  student: Student;
  results: Result[];
}

export const ResultCard: React.FC<ResultCardProps> = ({ student, results }) => {
  const summary = results[0]; // Primary summary data

  if (!summary) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl space-y-8"
    >
      {/* Student Profile Header */}
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-950">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
                <UserCheck size={40} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">{student.studentName}</h2>
                <p className="text-blue-100 opacity-90">Student ID: {student.studentId} • Grade {student.grade}</p>
              </div>
            </div>
            <button
              onClick={() => generateTranscriptPDF(student, results)}
              className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <FileDown size={20} />
              Download Transcript
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px bg-gray-100 dark:bg-gray-800 md:grid-cols-4">
          <div className="bg-white p-6 dark:bg-gray-950">
            <p className="text-xs font-semibold text-gray-500 uppercase">Age</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{student.age} Years</p>
          </div>
          <div className="bg-white p-6 dark:bg-gray-950">
            <p className="text-xs font-semibold text-gray-500 uppercase">Sex</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{student.sex}</p>
          </div>
          <div className="bg-white p-6 dark:bg-gray-950">
            <p className="text-xs font-semibold text-gray-500 uppercase">Academic Year</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">2023/24</p>
          </div>
          <div className="bg-white p-6 dark:bg-gray-950">
            <p className="text-xs font-semibold text-gray-500 uppercase">Status</p>
            <span className={`inline-flex items-center rounded-md px-2 py-1 text-sm font-bold ${
              summary.finalStatus === 'Pass' 
                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            }`}>
              {summary.finalStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Subject Details Table */}
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-950">
        <div className="border-b border-gray-100 p-6 dark:border-gray-800">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Subject Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-900/50">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Subject</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Semester 1</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Semester 2</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Average</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {results.map((r, idx) => (
                <motion.tr 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-900/30"
                >
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{r.subject}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{r.semester1}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{r.semester2}</td>
                  <td className="px-6 py-4 font-bold text-blue-600 dark:text-blue-400">{r.subjectAverage.toFixed(1)}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Performance Summary Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Semester 1 */}
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-800 dark:bg-gray-950">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="font-bold text-gray-900 dark:text-white">Semester 1</h4>
            <div className="rounded-lg bg-blue-100 p-2 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total</span>
              <span className="font-bold text-gray-900 dark:text-white">{summary.semester1Total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Average</span>
              <span className="font-bold text-gray-900 dark:text-white">{summary.semester1Average.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Rank</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">#{summary.semester1Rank}</span>
            </div>
          </div>
        </div>

        {/* Semester 2 */}
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-800 dark:bg-gray-950">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="font-bold text-gray-900 dark:text-white">Semester 2</h4>
            <div className="rounded-lg bg-indigo-100 p-2 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total</span>
              <span className="font-bold text-gray-900 dark:text-white">{summary.semester2Total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Average</span>
              <span className="font-bold text-gray-900 dark:text-white">{summary.semester2Average.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Rank</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">#{summary.semester2Rank}</span>
            </div>
          </div>
        </div>

        {/* Final Stats */}
        <div className="rounded-3xl border-2 border-blue-600 bg-blue-50 p-6 shadow-lg dark:border-blue-500 dark:bg-blue-900/10">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="font-bold text-blue-900 dark:text-blue-100">Final Result</h4>
            <div className="rounded-lg bg-blue-600 p-2 text-white shadow-md">
              <Award size={20} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-blue-700 dark:text-blue-300">Final Average</span>
              <span className="font-bold text-blue-900 dark:text-blue-100">{summary.finalAverage.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-blue-700 dark:text-blue-300">Cumulative Rank</span>
              <span className="text-lg font-black text-blue-600 dark:text-blue-400">#{summary.finalRank}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
