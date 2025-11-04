// API client for FastAPI backend communication
// Includes timeout, retry logic, and error handling

export interface Vulnerability {
  cwe_id: string;
  cwe_name: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  cvss_score: number;
  description: string;
  location: { line: number; column: number };
  code_snippet: string;
  recommendation: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  verdict: 'vulnerable' | 'safe';
  confidence: number;
  vulnerabilities: Vulnerability[];
  statistics: {
    total_lines: number;
    vulnerable_lines: number;
    safe_lines: number;
    code_complexity: number;
  };
  performance: {
    analysis_time: number;
    model_version: string;
  };
}

interface ApiError {
  message: string;
  status: number;
  details?: unknown;
}

// In production, you would configure this through your build system
// For now, we'll use a default that can be overridden
const API_BASE_URL = 'http://localhost:8000';
const REQUEST_TIMEOUT = 30000; // 30 seconds
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

class ApiClient {
  async fetchWithTimeout(url: string, options: RequestInit, timeout: number): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  async retry<T>(fn: () => Promise<T>, retries = MAX_RETRIES): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      if (retries > 0 && this.isRetryable(error)) {
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
        return this.retry(fn, retries - 1);
      }
      throw error;
    }
  }

  isRetryable(error: unknown): boolean {
    // Retry on network errors or 5xx status codes
    if (error instanceof Error) {
      return (
        error.name === 'AbortError' ||
        error.message === 'Failed to fetch'
      );
    }
    if (typeof error === 'object' && error !== null && 'status' in error) {
      const status = (error as { status: number }).status;
      return status >= 500 && status < 600;
    }
    return false;
  }

  async analyzeCode(code: string): Promise<AnalysisResult> {
    return this.retry(async () => {
      try {
        const response = await this.fetchWithTimeout(
          `${API_BASE_URL}/api/analyze`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code }),
          },
          REQUEST_TIMEOUT
        );

        if (!response.ok) {
          const error = await response.json().catch(() => ({}));
          throw {
            message: (error as { message?: string }).message || 'Analysis failed',
            status: response.status,
            details: error,
          } as ApiError;
        }

        return await response.json();
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          throw {
            message: 'Request timeout - analysis is taking too long',
            status: 408,
          } as ApiError;
        }
        throw error;
      }
    });
  }

  async analyzeFile(file: File): Promise<AnalysisResult> {
    return this.retry(async () => {
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await this.fetchWithTimeout(
          `${API_BASE_URL}/api/analyze/file`,
          {
            method: 'POST',
            body: formData,
          },
          REQUEST_TIMEOUT
        );

        if (!response.ok) {
          const error = await response.json().catch(() => ({}));
          throw {
            message: (error as { message?: string }).message || 'File analysis failed',
            status: response.status,
            details: error,
          } as ApiError;
        }

        return await response.json();
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          throw {
            message: 'Request timeout - file analysis is taking too long',
            status: 408,
          } as ApiError;
        }
        throw error;
      }
    });
  }

  async getHistory(): Promise<AnalysisResult[]> {
    // Mock implementation - replace with real API call when backend is ready
    return Promise.resolve([]);
  }

  async getHistoryItem(id: string): Promise<AnalysisResult> {
    // Mock implementation - replace with real API call when backend is ready
    return Promise.resolve(this.getMockResult());
  }

  // Mock response for development/demo purposes
  getMockResult(): AnalysisResult {
    return {
      id: `analysis-${Date.now()}`,
      timestamp: new Date().toISOString(),
      verdict: Math.random() > 0.5 ? 'vulnerable' : 'safe',
      confidence: Math.random() * 0.3 + 0.7, // 0.7 to 1.0
      vulnerabilities: [
        {
          cwe_id: 'CWE-79',
          cwe_name: 'Cross-site Scripting (XSS)',
          severity: 'HIGH',
          cvss_score: 7.5,
          description: 'The software does not neutralize or incorrectly neutralizes user-controllable input before it is placed in output that is used as a web page that is served to other users.',
          location: { line: 42, column: 15 },
          code_snippet: 'document.innerHTML = userInput;',
          recommendation: 'Use textContent instead of innerHTML, or sanitize user input with DOMPurify.',
        },
        {
          cwe_id: 'CWE-89',
          cwe_name: 'SQL Injection',
          severity: 'CRITICAL',
          cvss_score: 9.8,
          description: 'The software constructs all or part of an SQL command using externally-influenced input but does not neutralize special elements.',
          location: { line: 78, column: 20 },
          code_snippet: 'query = "SELECT * FROM users WHERE id=" + userId;',
          recommendation: 'Use parameterized queries or prepared statements to prevent SQL injection.',
        },
        {
          cwe_id: 'CWE-22',
          cwe_name: 'Path Traversal',
          severity: 'MEDIUM',
          cvss_score: 5.3,
          description: 'The software uses external input to construct a pathname but does not properly neutralize sequences such as "..".',
          location: { line: 103, column: 8 },
          code_snippet: 'fs.readFile(userPath);',
          recommendation: 'Validate and sanitize file paths, use path.normalize() and check against allowed directories.',
        },
      ],
      statistics: {
        total_lines: 250,
        vulnerable_lines: 3,
        safe_lines: 247,
        code_complexity: 45,
      },
      performance: {
        analysis_time: Math.random() * 2 + 1, // 1-3 seconds
        model_version: 'v2.1.0',
      },
    };
  }
}

export const apiClient = new ApiClient();

// Export convenience functions
export const analyzeCode = (code: string, filename?: string): Promise<AnalysisResult> => {
  // For now, we'll use the mock result since backend may not be available
  // In production, this would call apiClient.analyzeCode(code)
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = apiClient.getMockResult();
      resolve({
        ...result,
        id: `analysis-${Date.now()}`,
        timestamp: new Date().toISOString(),
      });
    }, 1500); // Simulate API delay
  });
};

export const analyzeFile = (file: File): Promise<AnalysisResult> => {
  return apiClient.analyzeFile(file);
};
