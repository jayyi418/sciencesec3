import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';
import React from 'react';

/**
 * Parses a string and renders segments enclosed in $...$ using KaTeX.
 * Also handles specific text patterns like (가), (나) if needed, 
 * though typically these are just text unless they need special formatting.
 */
export const renderContent = (text: string) => {
    if (!text) return null;

    // Replace double backslash newlines with actual newlines
    const processedText = text.replace(/\\n/g, '\n');

    // Split by $ to find math segments
    // Example: "The value of $x$ is..." -> ["The value of ", "x", " is..."]
    const parts = processedText.split('$');

    return (
        <span className="whitespace-pre-wrap">
            {parts.map((part, index) => {
                // Even indices are text, odd indices are math (assuming balanced $...$)
                if (index % 2 === 1) {
                    return <InlineMath key={index} math={part} />;
                }
                // For text parts, we can also check for other patterns if needed
                return <span key={index}>{part}</span>;
            })}
        </span>
    );
};
