import { memo } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { Vulnerability } from '../lib/api';

interface SeverityDistributionChartProps {
  vulnerabilities: Vulnerability[];
}

interface CVSSScoreChartProps {
  vulnerabilities: Vulnerability[];
}

interface VulnerabilityTrendChartProps {
  historyData?: Array<{
    date: string;
    vulnerabilities: number;
    severity: number;
  }>;
}

interface CodeMetricsRadarProps {
  statistics: {
    total_lines: number;
    vulnerable_lines: number;
    safe_lines: number;
    code_complexity: number;
  };
}

export const SeverityDistributionChart = memo(({ vulnerabilities }: SeverityDistributionChartProps) => {
  const severityCount = vulnerabilities.reduce((acc, vuln) => {
    acc[vuln.severity] = (acc[vuln.severity] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(severityCount).map(([severity, count]) => ({
    severity,
    count,
  }));

  const COLORS: Record<string, string> = {
    CRITICAL: '#ef4444',
    HIGH: '#f97316',
    MEDIUM: '#eab308',
    LOW: '#3b82f6',
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ severity, count }) => `${severity}: ${count}`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="count"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[entry.severity] || '#gray'} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
});

SeverityDistributionChart.displayName = 'SeverityDistributionChart';

export const CVSSScoreChart = memo(({ vulnerabilities }: CVSSScoreChartProps) => {
  const data = vulnerabilities.map((vuln, index) => ({
    name: `${vuln.cwe_id}`,
    cvss: vuln.cvss_score,
    severity: vuln.severity,
  }));

  const getColor = (severity: string): string => {
    switch (severity) {
      case 'CRITICAL':
        return '#ef4444';
      case 'HIGH':
        return '#f97316';
      case 'MEDIUM':
        return '#eab308';
      case 'LOW':
        return '#3b82f6';
      default:
        return '#6b7280';
    }
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis domain={[0, 10]} />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload;
              return (
                <div className="bg-background border rounded-lg p-3 shadow-lg">
                  <p className="font-semibold">{data.name}</p>
                  <p className="text-sm">CVSS Score: {data.cvss}</p>
                  <p className="text-sm">Severity: {data.severity}</p>
                </div>
              );
            }
            return null;
          }}
        />
        <Legend />
        <Bar dataKey="cvss" name="CVSS Score">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getColor(entry.severity)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
});

CVSSScoreChart.displayName = 'CVSSScoreChart';

export const VulnerabilityTrendChart = memo(({ historyData }: VulnerabilityTrendChartProps) => {
  const data = historyData || [
    { date: 'Week 1', vulnerabilities: 5, severity: 6.2 },
    { date: 'Week 2', vulnerabilities: 3, severity: 5.8 },
    { date: 'Week 3', vulnerabilities: 4, severity: 7.1 },
    { date: 'Week 4', vulnerabilities: 2, severity: 4.5 },
    { date: 'Week 5', vulnerabilities: 3, severity: 5.2 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-background border rounded-lg p-3 shadow-lg">
                  <p className="font-semibold">{payload[0].payload.date}</p>
                  <p className="text-sm">Vulnerabilities: {payload[0].value}</p>
                  <p className="text-sm">Avg Severity: {payload[1].value}</p>
                </div>
              );
            }
            return null;
          }}
        />
        <Legend />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="vulnerabilities"
          stroke="#8884d8"
          name="Vulnerabilities"
          strokeWidth={2}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="severity"
          stroke="#82ca9d"
          name="Avg Severity"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
});

VulnerabilityTrendChart.displayName = 'VulnerabilityTrendChart';

export const CodeMetricsRadar = memo(({ statistics }: CodeMetricsRadarProps) => {
  const data = [
    {
      metric: 'Coverage',
      value: Math.min(100, (statistics.total_lines / 1000) * 100),
      fullMark: 100,
    },
    {
      metric: 'Security',
      value: Math.max(0, 100 - (statistics.vulnerable_lines / statistics.total_lines) * 100),
      fullMark: 100,
    },
    {
      metric: 'Complexity',
      value: Math.min(100, statistics.code_complexity),
      fullMark: 100,
    },
    {
      metric: 'Quality',
      value: Math.max(0, 100 - (statistics.vulnerable_lines / statistics.total_lines) * 50),
      fullMark: 100,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="metric" />
        <PolarRadiusAxis angle={90} domain={[0, 100]} />
        <Radar
          name="Code Metrics"
          dataKey="value"
          stroke="#8884d8"
          fill="#8884d8"
          fillOpacity={0.6}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-background border rounded-lg p-3 shadow-lg">
                  <p className="font-semibold">{payload[0].payload.metric}</p>
                  <p className="text-sm">Score: {Math.round(payload[0].value)}/100</p>
                </div>
              );
            }
            return null;
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
});

CodeMetricsRadar.displayName = 'CodeMetricsRadar';

export default {
  SeverityDistributionChart,
  CVSSScoreChart,
  VulnerabilityTrendChart,
  CodeMetricsRadar,
};
