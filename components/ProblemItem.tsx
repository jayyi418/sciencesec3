import React from 'react';
import { Problem } from '@/types';
import { renderContent } from '@/utils/math-render';

interface ProblemItemProps {
    problem: Problem;
    index?: number; // Optional problem number if part of a list
}

const CIRCLED_NUMBERS = ['①', '②', '③', '④', '⑤'];

export const ProblemItem: React.FC<ProblemItemProps> = ({ problem, index }) => {
    return (
        <div className="flex flex-col gap-4 p-4 font-serif text-black">
            {/* Header / Classification */}
            {/* Header / Classification */}
            <div className="text-xs text-gray-500 border-b pb-1 mb-2">
                {typeof problem.classification === 'object' && problem.classification !== null ? (
                    // Format the classification object
                    // @ts-ignore - We know the structure from the error message
                    `[${problem.classification.largeUnit || ''}] ${problem.classification.middleUnit || ''} - ${problem.classification.smallUnit || ''}`
                ) : (
                    problem.classification
                )}
            </div>

            <div className="flex gap-2">
                {/* Problem Number (if provided) */}
                {index && <div className="font-bold text-lg">{index}.</div>}

                <div className="flex-1">
                    {/* Question Body */}
                    <div className="text-base leading-relaxed mb-4">
                        {renderContent(problem.question)}
                    </div>

                    {/* Image Area */}
                    {problem.hasImage && (
                        <div className="flex justify-center my-4">
                            {/* Placeholder or actual image */}
                            <div className="w-full max-w-[300px] flex items-center justify-center">
                                {problem.imageSource ? (
                                    <img src={problem.imageSource} alt="Problem Illustration" className="max-w-full max-h-64 object-contain" />
                                ) : (
                                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center border border-gray-200 text-gray-400">
                                        <span>이미지 영역</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Box Content (보기) */}
                    {problem.boxContent && (
                        <div className="border border-gray-400 p-3 my-4 relative">
                            <span className="absolute -top-3 left-2 bg-white px-1 text-sm font-bold text-gray-700">
                                &lt;보 기&gt;
                            </span>
                            <div className="text-sm leading-relaxed">
                                {renderContent(problem.boxContent)}
                            </div>
                        </div>
                    )}

                    {/* Options */}
                    {/* Options */}
                    {(() => {
                        // 1. Parse options
                        let optionsList: string[] = [];
                        const rawOptions = problem.options;

                        if (Array.isArray(rawOptions)) {
                            optionsList = rawOptions;
                        } else if (typeof rawOptions === 'string') {
                            const str = (rawOptions as string).trim();
                            try {
                                // Try parsing as JSON (handles ["a", "b"])
                                // Also replace single quotes with double quotes for JSON compatibility if needed, 
                                // though that's risky if content has quotes.
                                // Let's try direct JSON.parse first.
                                const parsed = JSON.parse(str);
                                if (Array.isArray(parsed)) {
                                    optionsList = parsed.map(String);
                                } else {
                                    optionsList = [String(parsed)];
                                }
                            } catch (e) {
                                // Fallback: Handle Postgres array format {a,b} or simple comma-separated
                                // Remove wrapping brackets (both [] and {})
                                const cleanStr = str.replace(/^[\{\[]|[\}\]]$/g, '');
                                if (cleanStr) {
                                    // Split by comma, handling potential quoted values roughly
                                    optionsList = cleanStr.split(',').map((s: string) => {
                                        return s.trim().replace(/^"|"$|^'|'$/g, '');
                                    });
                                }
                            }
                        }

                        if (!optionsList || optionsList.length === 0) {
                            // Debug: If type implies options but none found, show a warning (dev only)
                            if (problem.type?.includes('MULTIPLE')) {
                                return <div className="text-red-500 text-xs mt-2">Error: Options missing for multiple choice. Raw: {JSON.stringify(problem.options)}</div>;
                            }
                            return null;
                        }

                        // 2. Determine Layout
                        // Check if all options are short (e.g., less than 15 characters)
                        const isAllShort = optionsList.every(opt => opt.length < 15);
                        // We use grid-cols-3 for the "3+2" layout if all are short
                        const isGrid = isAllShort && optionsList.length === 5;

                        // Helper to sanitize and fix broken LaTeX from JSON parsing
                        const sanitizeOption = (opt: string) => {
                            // 1. Fix common escape sequence issues
                            // \f (form feed) -> \f (restore the backslash-f)
                            // Because \frac became \f + rac, we just need to turn \f back to string "\f"
                            let fixed = opt.replace(/\f/g, '\\f');

                            // 2. Fix other potential lost backslashes if possible (heuristic)
                            // e.g. "rac{" -> "\frac{" if \f was lost entirely? (Unlikely if it was \f)
                            if (fixed.startsWith('rac{')) fixed = '\\f' + fixed; // Just in case

                            // 3. Ensure math mode if it looks like math
                            // If it starts with \ (e.g. \frac, \sqrt) or contains math symbols, and isn't already wrapped in $
                            const isMath = /^\\[a-zA-Z]/.test(fixed) || fixed.includes('{') || fixed.includes('^') || fixed.includes('_');
                            if (isMath && !fixed.includes('$')) {
                                return `$${fixed}$`;
                            }
                            return fixed;
                        };

                        return (
                            <div className={`mt-4 text-sm ${isGrid ? 'grid grid-cols-3 gap-y-2 gap-x-4' : 'flex flex-col gap-y-2'}`}>
                                {optionsList.map((option, idx) => (
                                    <div key={idx} className="flex items-start gap-1 hover:bg-gray-50 rounded px-1 -ml-1 cursor-pointer">
                                        <span className="text-base leading-none mt-[2px] font-medium">{CIRCLED_NUMBERS[idx]}</span>
                                        <span className="leading-snug">{renderContent(sanitizeOption(option))}</span>
                                    </div>
                                ))}
                            </div>
                        );
                    })()}
                </div>
            </div>
        </div>
    );
};
