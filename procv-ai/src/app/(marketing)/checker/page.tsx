"use client";

import { useState } from "react";

export default function QuickCheckerPage() {
  const [score, setScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const onCheck = async () => {
    setLoading(true);
    // Mock: random score 50-90
    await new Promise((r) => setTimeout(r, 700));
    setScore(Math.floor(50 + Math.random() * 40));
    setLoading(false);
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-semibold">Quick ATS Checker</h1>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        Upload your resume and get an instant score. Sign up to see the full report.
      </p>
      <div className="mt-6 rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-800">
        <input type="file" className="w-full rounded-md border border-gray-300 p-2 text-sm dark:border-gray-700" />
        <button onClick={onCheck} disabled={loading} className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? "Checking..." : "Get quick score"}
        </button>
        {score !== null && (
          <div className="mt-6">
            <div className="text-4xl font-bold">{score}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">ATS Score</div>
          </div>
        )}
      </div>
    </main>
  );
}
