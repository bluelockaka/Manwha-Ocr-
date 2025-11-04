
import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { PanelPreview } from './components/PanelPreview';
import { ResultDisplay } from './components/ResultDisplay';
import { ActionButton } from './components/ActionButton';
import { Header } from './components/Header';
import { DeepDive } from './components/DeepDive';
import { analyzePanels, getQuickSummary, performDeepDive } from './services/geminiService';
import type { PanelFile } from './types';
import { Loader } from './components/Loader';

const App: React.FC = () => {
  const [panelFiles, setPanelFiles] = useState<PanelFile[]>([]);
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [summaryResult, setSummaryResult] = useState<string>('');
  const [deepDiveResult, setDeepDiveResult] = useState<string>('');
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState<boolean>(false);
  const [isLoadingSummary, setIsLoadingSummary] = useState<boolean>(false);
  const [isLoadingDeepDive, setIsLoadingDeepDive] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilesChange = (files: PanelFile[]) => {
    setPanelFiles(files);
    setAnalysisResult('');
    setSummaryResult('');
    setDeepDiveResult('');
    setError(null);
  };

  const handleAnalyze = useCallback(async () => {
    if (panelFiles.length === 0) return;
    setIsLoadingAnalysis(true);
    setError(null);
    setAnalysisResult('');
    try {
      const result = await analyzePanels(panelFiles);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
    } finally {
      setIsLoadingAnalysis(false);
    }
  }, [panelFiles]);

  const handleSummary = useCallback(async () => {
    if (panelFiles.length === 0) return;
    setIsLoadingSummary(true);
    setError(null);
    setSummaryResult('');
    try {
      const result = await getQuickSummary(panelFiles);
      setSummaryResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred while generating summary.');
    } finally {
      setIsLoadingSummary(false);
    }
  }, [panelFiles]);

  const handleDeepDive = useCallback(async (question: string) => {
    if (panelFiles.length === 0 || !question) return;
    setIsLoadingDeepDive(true);
    setError(null);
    setDeepDiveResult('');
    try {
      const result = await performDeepDive(panelFiles, question);
      setDeepDiveResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during deep dive.');
    } finally {
      setIsLoadingDeepDive(false);
    }
  }, [panelFiles]);
  
  const hasFiles = panelFiles.length > 0;

  return (
    <div className="min-h-screen bg-background font-sans text-on-surface">
      <main className="container mx-auto p-4 md:p-8">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Left Column: Upload and Controls */}
          <div className="flex flex-col space-y-6">
            <FileUpload onFilesChange={handleFilesChange} />
            {hasFiles && (
              <div className="bg-surface rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-3 text-on-surface">Uploaded Panels (Right-to-Left)</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {panelFiles.map((file) => (
                    <PanelPreview key={file.id} file={file} />
                  ))}
                </div>
              </div>
            )}
             {hasFiles && (
              <div className="bg-surface rounded-lg p-6 flex flex-col space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-on-surface">Standard Analysis</h3>
                    <p className="text-sm text-on-surface-secondary mb-3">Detailed OCR and visual breakdown of each panel.</p>
                    <ActionButton onClick={handleAnalyze} disabled={isLoadingAnalysis || !hasFiles} isLoading={isLoadingAnalysis}>
                      {isLoadingAnalysis ? 'Analyzing...' : 'Analyze Panels'}
                    </ActionButton>
                  </div>
                   <div>
                    <h3 className="text-lg font-semibold text-on-surface">Quick Summary</h3>
                    <p className="text-sm text-on-surface-secondary mb-3">A fast, low-latency overview of the uploaded panels.</p>
                     <ActionButton onClick={handleSummary} disabled={isLoadingSummary || !hasFiles} isLoading={isLoadingSummary} variant="secondary">
                      {isLoadingSummary ? 'Summarizing...' : 'Get Quick Summary'}
                    </ActionButton>
                  </div>
              </div>
             )}
          </div>

          {/* Right Column: Results */}
          <div className="flex flex-col space-y-6">
            {error && <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-lg">{error}</div>}
            
            <ResultDisplay title="Standard Analysis Result" content={analysisResult} isLoading={isLoadingAnalysis} />
            <ResultDisplay title="Quick Summary Result" content={summaryResult} isLoading={isLoadingSummary} />
            
            {hasFiles && (
              <DeepDive onDeepDive={handleDeepDive} isLoading={isLoadingDeepDive} result={deepDiveResult} />
            )}
            
            {!hasFiles && !analysisResult && !summaryResult && (
               <div className="bg-surface rounded-lg p-8 flex flex-col items-center justify-center text-center h-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-on-surface-secondary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  <h3 className="text-xl font-semibold text-on-surface">Your analysis will appear here.</h3>
                  <p className="text-on-surface-secondary mt-2">Upload one or more manga panels to get started.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
