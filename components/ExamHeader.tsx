import React from 'react';

export const ExamHeader: React.FC = () => {
    return (
        <div className="w-full border-b-2 border-black pb-2 mb-4 font-serif text-black">
            {/* Top Row: Title */}
            <div className="flex justify-center items-center relative mb-2">
                <div className="text-center">
                    <h1 className="text-2xl font-bold tracking-widest">테스트 학습지</h1>
                </div>
            </div>

            {/* Bottom Row: Subject Info */}
            <div className="flex justify-between items-end px-2">
                {/* Left: Subject Area */}
                <div className="flex items-center gap-2">
                    <div className="border-2 border-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                        1
                    </div>
                    <span className="text-lg font-bold">과학탐구 영역</span>
                </div>

                {/* Right: Specific Subject */}
                <div className="text-xl font-bold">
                    화학 I
                </div>
            </div>
        </div>
    );
};
