import { AlertTriangle, CheckCircle, Clock, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { AnalysisResult } from '../lib/api';

interface ResultCardProps {
  result: AnalysisResult;
}

export function ResultCard({ result }: ResultCardProps) {
  const isVulnerable = result.verdict === 'vulnerable';
  const confidencePercent = Math.round(result.confidence * 100);

  return (
    <Card className={`bg-white ${isVulnerable ? 'border-destructive' : 'border-green-500'}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {isVulnerable ? (
              <AlertTriangle className="h-8 w-8 text-destructive" aria-hidden="true" />
            ) : (
              <CheckCircle className="h-8 w-8 text-green-500" aria-hidden="true" />
            )}
            <div>
              <CardTitle>
                {isVulnerable ? 'Vulnerabilities Detected' : 'Code is Safe'}
              </CardTitle>
              <CardDescription>
                Analysis completed at {new Date(result.timestamp).toLocaleString()}
              </CardDescription>
            </div>
          </div>
          <Badge variant={isVulnerable ? 'destructive' : 'default'}>
            {result.verdict.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm">Confidence Score</span>
            <span className="text-sm">{confidencePercent}%</span>
          </div>
          <Progress value={confidencePercent} className="h-2" aria-label={`Confidence: ${confidencePercent}%`} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Lines</p>
            <p className="text-2xl">{result.statistics.total_lines}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Vulnerable Lines</p>
            <p className="text-2xl text-destructive">{result.statistics.vulnerable_lines}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Complexity</p>
            <p className="text-2xl">{result.statistics.code_complexity}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Issues Found</p>
            <p className="text-2xl">{result.vulnerabilities.length}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>{result.performance.analysis_time.toFixed(2)}s</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4" aria-hidden="true" />
            <span>Model {result.performance.model_version}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
