import { useState } from 'react';
import { Code2, Upload, AlertCircle, Loader2, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { toast } from 'sonner@2.0.3';
import { analyzeCode, AnalysisResult } from '../lib/api';

interface AnalyzePageProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
}

export function AnalyzePage({ onAnalysisComplete }: AnalyzePageProps) {
  const [code, setCode] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (selectedFile: File) => {
    const validExtensions = ['.java', '.txt'];
    const fileExtension = selectedFile.name.substring(selectedFile.name.lastIndexOf('.')).toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
      setError('Please select a valid Java file (.java or .txt)');
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setFile(selectedFile);
    setError('');
    setCode(''); // Clear pasted code when file is selected
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleClear = () => {
    setCode('');
    setFile(null);
    setError('');
  };

  const handleAnalyze = async () => {
    let codeToAnalyze = '';

    if (file) {
      try {
        codeToAnalyze = await file.text();
      } catch (err) {
        setError('Failed to read file');
        return;
      }
    } else if (code.trim()) {
      codeToAnalyze = code;
    } else {
      setError('Please paste code or upload a file');
      return;
    }

    setIsAnalyzing(true);
    setError('');

    try {
      const result = await analyzeCode(codeToAnalyze, file?.name);
      toast.success('Analysis complete!');
      onAnalysisComplete(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Analysis failed. Please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const isValid = (code.trim().length > 0 || file !== null) && !isAnalyzing;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl">Code Vulnerability Analysis</h1>
        <p className="text-muted-foreground">
          Submit your Java code for comprehensive security analysis
        </p>
        <div className="flex justify-center gap-2 flex-wrap">
          <Badge variant="outline" className="bg-white">
            Binary Classification
          </Badge>
          <Badge variant="outline" className="bg-white">
            CWE Detection
          </Badge>
          <Badge variant="outline" className="bg-white">
            Confidence Scores
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-[1fr,320px] gap-6">
        {/* Left: Code Input */}
        <Card className="p-6 bg-white border-border space-y-4">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-[#2196F3]" aria-hidden="true" />
            <h2 className="text-lg">Java Code Input</h2>
          </div>

          {/* File Upload Zone */}
          {!code.trim() && (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive ? 'border-[#2196F3] bg-[#2196F3]/5' : 'border-border'
              }`}
            >
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" aria-hidden="true" />
              <p className="text-sm text-muted-foreground mb-4">
                Drag and drop your Java file here, or
              </p>
              <label>
                <input
                  type="file"
                  accept=".java,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Choose file"
                />
                <Button type="button" variant="outline" className="cursor-pointer" asChild>
                  <span>Choose File</span>
                </Button>
              </label>
              <p className="text-xs text-muted-foreground mt-4">
                Supports .java and .txt files (max 5MB)
              </p>
            </div>
          )}

          {/* File Info */}
          {file && (
            <Alert className="bg-[#2196F3]/10 border-[#2196F3]">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFile(null)}
                  aria-label="Remove file"
                >
                  <X className="h-4 w-4" />
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {/* Code Textarea */}
          {!file && (
            <div className="space-y-2">
              <Textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your Java code here"
                className="min-h-[400px] font-mono text-sm bg-white"
                aria-label="Java code input"
              />
              <p className="text-xs text-muted-foreground">
                Tip: Paste complete Java methods or classes for best results
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </Card>

        {/* Right: Actions */}
        <div className="space-y-6">
          <Card className="p-6 bg-white border-border space-y-4">
            <h3>Actions</h3>
            
            <Button
              onClick={handleAnalyze}
              disabled={!isValid}
              className="w-full bg-[#2196F3] hover:bg-[#1976D2] text-white"
              size="lg"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Analyzing...
                </>
              ) : (
                'Analyze Code'
              )}
            </Button>

            <Button
              onClick={handleClear}
              variant="outline"
              className="w-full"
              disabled={isAnalyzing}
            >
              Clear
            </Button>
          </Card>

          <Card className="p-6 bg-[#2196F3]/5 border-[#2196F3]/20 space-y-3">
            <h3 className="text-sm">Analysis includes:</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Vulnerability detection</li>
              <li>• CWE classification</li>
              <li>• Confidence scores</li>
              <li>• Top-3 predictions</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
