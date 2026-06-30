import { Building2, ShoppingCart, Globe2, Stethoscope, Zap, Factory, ChevronRight } from 'lucide-react';

export function IndustryExplorer() {
  const industries = [
    { icon: Building2, label: 'Banking & Financial Services', projects: 24, bgColor: 'bg-blue-50', iconColor: 'text-blue-600' },
    { icon: ShoppingCart, label: 'Retail', projects: 18, bgColor: 'bg-orange-50', iconColor: 'text-orange-600' },
    { icon: Globe2, label: 'Add-in & E-commerce', projects: 12, bgColor: 'bg-cyan-50', iconColor: 'text-cyan-600' },
    { icon: Stethoscope, label: 'Healthcare', projects: 20, bgColor: 'bg-rose-50', iconColor: 'text-rose-600' },
    { icon: Zap, label: 'Automotive', projects: 9, bgColor: 'bg-amber-50', iconColor: 'text-amber-600' },
    { icon: Factory, label: 'Manufacturing', projects: 15, bgColor: 'bg-slate-50', iconColor: 'text-slate-600' },
  ];

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Explore by Industry</h2>
        <button className="flex items-center gap-1 text-primary hover:opacity-80 transition-opacity text-sm font-medium">
          View all industries
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {industries.map((industry, idx) => (
          <button
            key={idx}
            className="p-4 rounded-lg bg-background border border-border hover:border-primary hover:bg-secondary transition-all text-left group"
          >
            <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${industry.bgColor} mb-3 group-hover:scale-110 transition-transform`}>
              <industry.icon className={`w-6 h-6 ${industry.iconColor}`} />
            </div>
            <p className="font-medium text-foreground text-sm">{industry.label}</p>
            <p className="text-xs text-muted-foreground mt-1">{industry.projects} projects</p>
          </button>
        ))}
      </div>
    </div>
  );
}
