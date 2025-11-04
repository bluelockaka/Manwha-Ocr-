
import React, { useState } from 'react';
import { ActionButton } from './ActionButton';
import { ResultDisplay } from './ResultDisplay';

interface DeepDiveProps {
    onDeepDive: (question: string) => Promise<void>;
    isLoading: boolean;
    result: string;
}

export const DeepDive: React.FC<DeepDiveProps> = ({ onDeepDive, isLoading, result }) => {
    const [question, setQuestion] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(question.trim()){
            onDeepDive(question);
        }
    };
    
    return (
        <div className="bg-surface/50 border border-surface rounded-lg p-6">
            <h3 className="text-xl font-bold text-on-surface mb-2">Deep Dive Analysis <span className="text-sm font-normal text-primary">(Powered by Gemini 2.5 Pro)</span></h3>
            <p className="text-on-surface-secondary text-sm mb-4">
                Ask a complex question about the uploaded panels. The AI will use its advanced reasoning ("Thinking Mode") to provide an in-depth answer.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                 <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="e.g., Analyze the progression of the character's emotional state across these panels."
                    className="w-full bg-background border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 resize-none text-on-surface"
                    rows={3}
                    disabled={isLoading}
                />
                <ActionButton type="submit" isLoading={isLoading} disabled={isLoading || !question.trim()}>
                    {isLoading ? 'Thinking...' : 'Start Deep Dive'}
                </ActionButton>
            </form>
            { (result || isLoading) && <div className="mt-6"><ResultDisplay title="" content={result} isLoading={isLoading} /></div> }
        </div>
    );
};
