import { Shield, Brain, Lock, FileText, ExternalLink } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function AboutPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <Shield className="h-12 w-12 text-[#2196F3]" aria-hidden="true" />
          </div>
        </div>
        <h1 className="text-4xl">About VulnDetect</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          AI-powered security analysis for your Java code
        </p>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Project Overview */}
        <Card className="p-6 bg-white border-border space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#2196F3]" aria-hidden="true" />
            <h2>Project Overview</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            VulnDetect is an advanced code vulnerability detection system that uses machine learning 
            to identify security weaknesses in Java code. Our system provides binary classification 
            of vulnerable vs. non-vulnerable code, along with detailed CWE (Common Weakness Enumeration) 
            classifications and confidence scores.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Built with modern React and FastAPI backend, VulnDetect offers a seamless experience 
            for developers to quickly assess their code's security posture.
          </p>
        </Card>

        {/* Model Overview */}
        <Card className="p-6 bg-white border-border space-y-4">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-[#2196F3]" aria-hidden="true" />
            <h2>Model Overview</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Our analysis engine is powered by state-of-the-art machine learning models trained 
            on extensive datasets of vulnerable and secure code patterns. The system performs:
          </p>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-[#2196F3] mt-1">•</span>
              <span><strong>Binary Classification:</strong> Determines if code contains vulnerabilities</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#2196F3] mt-1">•</span>
              <span><strong>CWE Detection:</strong> Identifies specific weakness types</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#2196F3] mt-1">•</span>
              <span><strong>Confidence Scoring:</strong> Provides reliability metrics for predictions</span>
            </li>
          </ul>
        </Card>

        {/* Privacy & Security */}
        <Card className="p-6 bg-white border-border space-y-4">
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-[#2196F3]" aria-hidden="true" />
            <h2>Privacy & Security</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We take your privacy seriously. Here's what happens with your code:
          </p>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-[#2196F3] mt-1">•</span>
              <span>Code is analyzed in real-time and not permanently stored</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#2196F3] mt-1">•</span>
              <span>Analysis results are stored locally in your browser</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#2196F3] mt-1">•</span>
              <span>No code snippets are shared with third parties</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#2196F3] mt-1">•</span>
              <span>Communication with the server uses secure HTTPS</span>
            </li>
          </ul>
          <p className="text-xs text-muted-foreground italic mt-4">
            Note: This tool is intended for educational and research purposes. 
            Do not submit proprietary or sensitive production code.
          </p>
        </Card>

        {/* Documentation & Resources */}
        <Card className="p-6 bg-white border-border space-y-4">
          <div className="flex items-center gap-2">
            <ExternalLink className="h-5 w-5 text-[#2196F3]" aria-hidden="true" />
            <h2>Resources</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Learn more about secure coding practices and vulnerability detection:
          </p>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              asChild
            >
              <a
                href="https://cwe.mitre.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                CWE - Common Weakness Enumeration
              </a>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              asChild
            >
              <a
                href="https://owasp.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                OWASP - Open Web Application Security
              </a>
            </Button>
          </div>
        </Card>
      </div>

      {/* Technical Details */}
      <Card className="p-6 bg-white border-border space-y-4">
        <h2>Technical Stack</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm mb-2">Frontend</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• React with TypeScript</li>
              <li>• Tailwind CSS</li>
              <li>• Recharts for visualization</li>
              <li>• WCAG 2.1 AA compliant</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm mb-2">Backend</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• FastAPI framework</li>
              <li>• Machine Learning models</li>
              <li>• RESTful API</li>
              <li>• Real-time processing</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm mb-2">Features</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Responsive design</li>
              <li>• Dark/Light mode support</li>
              <li>• Local storage</li>
              <li>• Keyboard navigation</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
