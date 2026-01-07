'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/utils/supabase/client';
import { ProblemItem } from '@/components/ProblemItem';
import { Problem } from '@/types';

// Mock data for fallback or testing
const MOCK_PROBLEM: Problem = {
    id: 2,
    classification: '[Ⅰ. 물질의 구성] 1. 화학의 유용성 - 02. 탄소 화합물',
    question: '다음은 탄소 화합물 (가)~(다)에 대한 설명이다. 이에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은?',
    boxContent: 'ㄱ. (가)는 메테인($CH_4$)이다.\nㄴ. (나)는 에탄올($C_2H_5OH$)이다.\nㄷ. (다)는 아세트산($CH_3COOH$)이다.',
    hasImage: false,
    options: [
        'ㄱ',
        'ㄷ',
        'ㄱ, ㄴ',
        'ㄴ, ㄷ',
        'ㄱ, ㄴ, ㄷ'
    ]
};

export default function ExamPreviewPage() {
    const [problem, setProblem] = useState<Problem | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchProblem() {
            try {
                setLoading(true);
                // Attempt to fetch from Supabase
                const { data, error } = await supabase
                    .from('problems')
                    .select('*')
                    .eq('id', 2)
                    .single();

                if (error) {
                    console.warn('Supabase fetch error (using mock data):', error.message);
                    setProblem(MOCK_PROBLEM);
                } else if (data) {
                    setProblem(data as Problem);
                } else {
                    setProblem(MOCK_PROBLEM);
                }
            } catch (err) {
                console.error('Unexpected error:', err);
                setProblem(MOCK_PROBLEM);
            } finally {
                setLoading(false);
            }
        }

        fetchProblem();
    }, []);

    if (loading) return <div className="p-10 text-center">Loading...</div>;
    if (!problem) return <div className="p-10 text-center">No data found.</div>;

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
            {/* A4 Paper-like Container */}
            <div className="w-full max-w-[1000px] bg-white shadow-lg min-h-[1400px] flex">

                {/* Left Column */}
                <div className="flex-1 p-8 border-r border-gray-200 border-dashed">
                    <ProblemItem problem={problem} index={2} />
                </div>

                {/* Right Column (Empty for now, or could show next problem) */}
                <div className="flex-1 p-8">
                    {/* Future content */}
                    <div className="text-gray-300 text-center mt-20">
                        (우측 단 - 추가 문제 영역)
                    </div>
                </div>

            </div>
        </div>
    );
}
