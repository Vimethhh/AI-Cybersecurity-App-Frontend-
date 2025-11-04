import { useState, useMemo } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ResultCard } from '../components/ResultCard';
import { VulnerabilityCard } from '../components/VulnerabilityCard';
import { ChartContainer } from '../components/ChartContainer';
import { SeverityDistributionChart, CVSSScoreChart, VulnerabilityTrendChart, CodeMetricsRadar } from '../components/Charts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner@2.0.3';
import { AnalysisResult } from '../lib/api';

interface ResultsPageProps {
  result: AnalysisResult;
  onBack: () => void;
}

export function ResultsPage({ result, onBack }: ResultsPageProps) {
  const [severityFilter, setSeverityFilter] = useState<string>('all');

  const filteredVulnerabilities = useMemo(() => {
    if (severityFilter === 'all') {
      return result.vulnerabilities;
    }
    return result.vulnerabilities.filter(v => v.severity === severityFilter);
  }, [result.vulnerabilities, severityFilter]);

  const handleExport = () => {
    const reportData = {
      ...result,
      exported_at: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `security-report-${result.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Report exported successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="hover:bg-white">
          <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
          Back to Analyze
        </Button>
        <Button variant="outline" onClick={handleExport} className="bg-white hover:bg-gray-50">
          <Download className="mr-2 h-4 w-4" aria-hidden="true" />
          Export Report
        </Button>
      </div>

      <ResultCard result={result} />

      <Tabs defaultValue="vulnerabilities" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="vulnerabilities">
            Vulnerabilities ({result.vulnerabilities.length})
          </TabsTrigger>
          <TabsTrigger value="visualizations">Visualizations</TabsTrigger>
        </TabsList>

        <TabsContent value="vulnerabilities" className="space-y-6">
          {result.vulnerabilities.length > 0 ? (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl">Security Issues</h2>
                <div className="w-48">
                  <Select value={severityFilter} onValueChange={setSeverityFilter}>
                    <SelectTrigger aria-label="Filter by severity">
                      <SelectValue placeholder="Filter by severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severities</SelectItem>
                      <SelectItem value="CRITICAL">Critical</SelectItem>
                      <SelectItem value="HIGH">High</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="LOW">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                {filteredVulnerabilities.map((vulnerability, index) => (
                  <VulnerabilityCard
                    key={`${vulnerability.cwe_id}-${index}`}
                    vulnerability={vulnerability}
                    index={result.vulnerabilities.indexOf(vulnerability)}
                  />
                ))}
              </div>

              {filteredVulnerabilities.length === 0 && (
                <p className="text-center text-muted-foreground py-8">
                  No vulnerabilities match the selected filter
                </p>
              )}
            </>
          ) : (
            <div className="text-center py-12 space-y-2">
              <p className="text-xl">No vulnerabilities detected! 🎉</p>
              <p className="text-muted-foreground">Your code passed all security checks.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="visualizations" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {result.vulnerabilities.length > 0 && (
              <>
                <ChartContainer
                  title="Severity Distribution"
                  description="Distribution of vulnerabilities by severity level"
                >
                  <SeverityDistributionChart vulnerabilities={result.vulnerabilities} />
                </ChartContainer>

                <ChartContainer
                  title="CVSS Scores"
                  description="Common Vulnerability Scoring System scores for each issue"
                >
                  <CVSSScoreChart vulnerabilities={result.vulnerabilities} />
                </ChartContainer>
              </>
            )}

            <ChartContainer
              title="Code Quality Metrics"
              description="Overall code quality and security assessment"
            >
              <CodeMetricsRadar statistics={result.statistics} />
            </ChartContainer>

            <ChartContainer
              title="Historical Trend"
              description="Vulnerability trends over time"
            >
              <VulnerabilityTrendChart />
            </ChartContainer>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
