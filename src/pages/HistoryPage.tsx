import { useEffect } from 'react';
import { HistoryTable } from '../components/HistoryTable';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Info } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { AnalysisResult } from '../lib/api';

interface HistoryItem {
  id: string;
  timestamp: string;
  verdict: 'vulnerable' | 'safe';
  confidence: number;
  vulnerabilities_count: number;
  file_name?: string;
}

interface HistoryPageProps {
  onViewResult: (result: AnalysisResult) => void;
}

export function HistoryPage({ onViewResult }: HistoryPageProps) {
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('analysis-history', []);

  const handleView = (id: string) => {
    // In a real app, fetch from backend
    // For now, generate mock data
    const mockResult: AnalysisResult = {
      id,
      timestamp: new Date().toISOString(),
      verdict: Math.random() > 0.5 ? 'vulnerable' : 'safe',
      confidence: Math.random() * 0.3 + 0.7,
      vulnerabilities: [
        {
          cwe_id: 'CWE-79',
          cwe_name: 'Cross-site Scripting (XSS)',
          severity: 'HIGH',
          cvss_score: 7.5,
          description: 'The software does not neutralize or incorrectly neutralizes user-controllable input.',
          location: { line: 42, column: 15 },
          code_snippet: 'document.innerHTML = userInput;',
          recommendation: 'Use textContent instead of innerHTML, or sanitize user input.',
        },
      ],
      statistics: {
        total_lines: 250,
        vulnerable_lines: 1,
        safe_lines: 249,
        code_complexity: 45,
      },
      performance: {
        analysis_time: 1.5,
        model_version: 'v2.1.0',
      },
    };
    
    onViewResult(mockResult);
  };

  const handleDelete = (id: string) => {
    setHistory(history.filter(item => item.id !== id));
  };

  // Generate some mock history data for demonstration
  useEffect(() => {
    if (history.length === 0) {
      const mockHistory: HistoryItem[] = [
        {
          id: 'analysis-001',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          verdict: 'vulnerable',
          confidence: 0.92,
          vulnerabilities_count: 3,
          file_name: 'auth.js',
        },
        {
          id: 'analysis-002',
          timestamp: new Date(Date.now() - 172800000).toISOString(),
          verdict: 'safe',
          confidence: 0.88,
          vulnerabilities_count: 0,
          file_name: 'utils.py',
        },
        {
          id: 'analysis-003',
          timestamp: new Date(Date.now() - 259200000).toISOString(),
          verdict: 'vulnerable',
          confidence: 0.95,
          vulnerabilities_count: 5,
          file_name: 'database.cpp',
        },
        {
          id: 'analysis-004',
          timestamp: new Date(Date.now() - 345600000).toISOString(),
          verdict: 'safe',
          confidence: 0.91,
          vulnerabilities_count: 0,
          file_name: 'main.go',
        },
      ];
      setHistory(mockHistory);
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl">Analysis History</h1>
        <p className="text-muted-foreground">
          View and manage your previous security analyses
        </p>
      </div>

      {history.length > 0 ? (
        <div className="bg-white rounded-xl shadow-md border border-border">
          <HistoryTable
            items={history}
            onView={handleView}
            onDelete={handleDelete}
          />
        </div>
      ) : (
        <Alert className="bg-white border-border">
          <Info className="h-4 w-4" />
          <AlertTitle>No analysis history</AlertTitle>
          <AlertDescription>
            Your analysis history will appear here once you start analyzing code.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
