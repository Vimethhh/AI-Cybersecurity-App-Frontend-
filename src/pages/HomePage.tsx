import { Shield, Bug, BarChart3, Target, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Bug,
      title: 'Binary Classification',
      description: 'Quickly determine if your code contains vulnerabilities with high accuracy binary classification.',
    },
    {
      icon: BarChart3,
      title: 'CWE Detection',
      description: 'Identify specific Common Weakness Enumeration (CWE) types in your code with detailed predictions.',
    },
    {
      icon: Target,
      title: 'Confidence Scores',
      description: 'Get detailed confidence scores and top-3 vulnerability predictions for comprehensive analysis.',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Submit Code',
      description: 'Paste your Java code into the analysis form',
      color: 'text-[#2196F3]',
    },
    {
      number: '2',
      title: 'AI Analysis',
      description: 'Our ML model analyzes your code for vulnerabilities',
      color: 'text-[#2196F3]',
    },
    {
      number: '3',
      title: 'Get Results',
      description: 'Review detailed findings and CWE classifications',
      color: 'text-[#2196F3]',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="text-center space-y-6 pt-8">
        <div className="flex justify-center">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <Shield className="h-16 w-16 text-[#2196F3]" aria-hidden="true" />
          </div>
        </div>
        
        <h1 className="text-5xl">VulnDetect</h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          AI-Powered Code Vulnerability Detection
        </p>
        
        <p className="text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Analyze your Java code for security vulnerabilities using advanced machine learning models. 
          Get instant feedback on potential security risks and CWE classifications.
        </p>
      </section>

      {/* Features Cards */}
      <section className="grid md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="p-6 text-center space-y-4 hover:shadow-xl transition-shadow bg-white border-border">
            <div className="flex justify-center">
              <div className="bg-[#2196F3]/10 p-4 rounded-xl">
                <feature.icon className="h-10 w-10 text-[#2196F3]" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-lg">{feature.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {feature.description}
            </p>
          </Card>
        ))}
      </section>

      {/* How It Works */}
      <section className="space-y-8">
        <h2 className="text-3xl text-center">How It Works</h2>
        
        <Card className="p-8 bg-white border-border">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center space-y-3">
                <div className="flex justify-center">
                  <div className={`w-12 h-12 rounded-full bg-[#2196F3] text-white flex items-center justify-center text-xl font-semibold`}>
                    {step.number}
                  </div>
                </div>
                <h3 className={`text-lg ${step.color}`}>{step.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-6 py-8">
        <h2 className="text-2xl">Ready to secure your code?</h2>
        <p className="text-muted-foreground">
          Navigate to the Analyze page to get started
        </p>
        <Button
          onClick={() => onNavigate('analyze')}
          className="bg-[#2196F3] hover:bg-[#1976D2] text-white px-8 py-6 text-lg group"
          size="lg"
        >
          Analyze Code
          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </Button>
      </section>
    </div>
  );
}
