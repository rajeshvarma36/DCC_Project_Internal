import { Users2, FileText, Truck, Shield, ChevronRight } from 'lucide-react';

export function PopularUseCases() {
  const useCases = [
    {
      icon: Users2,
      title: 'Customer Management',
      description: 'Unified 360° view of customer data across channels with AI-driven insights and predictive analytics.',
      tags: ['CRM', 'AI'],
      projects: 14,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      icon: FileText,
      title: 'Policy Administration',
      description: 'End-to-end digital policy lifecycle management with automated underwriting and claims processing.',
      tags: ['Insurance', 'Automation'],
      projects: 9,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      icon: Truck,
      title: 'Supply Chain Visibility',
      description: 'Real-time tracking and optimization of supply chain operations with ML-powered demand forecasting.',
      tags: ['IoT', 'ML'],
      projects: 11,
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      icon: Shield,
      title: 'Fraud Detection',
      description: 'AI-powered anomaly detection and real-time transaction monitoring to prevent financial fraud.',
      tags: ['AI', 'Security'],
      projects: 7,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Popular Use Cases</h2>
        <button className="flex items-center gap-1 text-primary hover:opacity-80 transition-opacity text-sm font-medium">
          View all use cases
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {useCases.map((useCase, idx) => (
          <div
            key={idx}
            className="bg-card rounded-lg p-6 border border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer group"
          >
            <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${useCase.bgColor} mb-4 group-hover:scale-110 transition-transform`}>
              <useCase.icon className={`w-6 h-6 ${useCase.iconColor}`} />
            </div>
            <h3 className="font-bold text-foreground mb-2">{useCase.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{useCase.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {useCase.tags.map((tag, tagIdx) => (
                <span key={tagIdx} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">{useCase.projects} projects</p>
          </div>
        ))}
      </div>
    </div>
  );
}
