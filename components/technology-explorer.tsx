import { ChevronRight, Code2, Cloud, CloudCog, Layers, Zap, Settings } from 'lucide-react';

export function TechnologyExplorer() {
  const techs = [
    { label: 'React', icon: Code2, projects: 48, category: 'Frontend', bgColor: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'AWS', icon: Cloud, projects: 62, category: 'Cloud', bgColor: 'bg-orange-50', iconColor: 'text-orange-600' },
    { label: 'Azure', icon: CloudCog, projects: 44, category: 'Cloud', bgColor: 'bg-cyan-50', iconColor: 'text-cyan-600' },
    { label: 'Mendix', icon: Layers, projects: 71, category: 'Low-Code', bgColor: 'bg-indigo-50', iconColor: 'text-indigo-600' },
    { label: 'Appian', icon: Zap, projects: 35, category: 'BPM', bgColor: 'bg-amber-50', iconColor: 'text-amber-600' },
    { label: 'Pega', icon: Settings, projects: 22, category: 'CRM/BPM', bgColor: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  ];

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Explore by Technology</h2>
        <button className="flex items-center gap-1 text-primary hover:opacity-80 transition-opacity text-sm font-medium">
          View all technologies
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {techs.map((tech, idx) => (
          <button
            key={idx}
            className="p-4 rounded-lg bg-background border border-border hover:border-primary hover:bg-secondary transition-all text-center group"
          >
            <div className={`w-12 h-12 mx-auto ${tech.bgColor} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <tech.icon className={`w-6 h-6 ${tech.iconColor}`} />
            </div>
            <p className="font-medium text-foreground text-sm">{tech.label}</p>
            <p className="text-xs text-muted-foreground mt-1">{tech.projects} projects</p>
            <p className="text-xs text-muted-foreground">{tech.category}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
