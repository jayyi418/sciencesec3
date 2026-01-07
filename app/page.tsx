'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { supabase } from '@/utils/supabase/client';
import { ProblemItem } from '@/components/ProblemItem';
import { ExamHeader } from '@/components/ExamHeader';
import { Problem } from '@/types';

// ... (MOCK_PROBLEM remains same)

export default function ExamPreviewPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProblems() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('problems')
          .select('*');

        if (error) {
          console.warn('Supabase fetch error:', error.message);
        } else if (data) {
          // Map raw data keys to Problem interface
          const formattedData: Problem[] = data.map((item: any) => ({
            ...item,
            classification: item['classification (JSON)'] || item.classification,
            options: item['options (JSON)'] || item.options,
            tags: item['tags (JSON)'] || item.tags,
          }));

          // Shuffle and pick 10
          const shuffled = formattedData.sort(() => 0.5 - Math.random());
          setProblems(shuffled.slice(0, 10));
        }
      } catch (err) {
        console.error('Unexpected error:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProblems();
  }, []);

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (problems.length === 0) return <div className="p-10 text-center">No data found.</div>;

  // Split problems for two columns (e.g., half and half)
  const midPoint = Math.ceil(problems.length / 2);
  const leftProblems = problems.slice(0, midPoint);
  const rightProblems = problems.slice(midPoint);

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center relative">
      {/* Site Logo */}
      <div className="absolute top-4 left-4">
        <Image
          src="/ZIP4.svg"
          alt="ZIP4 Logo"
          width={100}
          height={30}
          className="h-8 w-auto"
        />
      </div>

      {/* A4 Paper-like Container */}
      <div className="w-full max-w-[1000px] bg-white shadow-lg min-h-[1400px] flex flex-col p-8">

        <ExamHeader />

        <div className="flex flex-1 w-full">
          {/* Left Column */}
          <div className="flex-1 pr-8 border-r border-gray-200 border-dashed flex flex-col gap-12">
            {leftProblems.map((problem, idx) => (
              <ProblemItem key={problem.id} problem={problem} index={idx + 1} />
            ))}
          </div>

          {/* Right Column */}
          <div className="flex-1 pl-8 flex flex-col gap-12">
            {rightProblems.map((problem, idx) => (
              <ProblemItem key={problem.id} problem={problem} index={midPoint + idx + 1} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
