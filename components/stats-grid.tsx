import { Archive, Award, Sparkles, TestTubes, Rocket } from 'lucide-react';

export function StatsGrid() {
  const stats = [
    { icon: Archive, label: 'Your Projects', value: '120', bgColor: 'bg-blue-50', iconColor: 'text-blue-600' },
    { icon: Award, label: 'Completed Projects', value: '78', bgColor: 'bg-green-50', iconColor: 'text-green-600' },
    { icon: Sparkles, label: 'AI Solutions', value: '32', bgColor: 'bg-purple-50', iconColor: 'text-purple-600' },
    { icon: TestTubes, label: 'POCs', value: '18', bgColor: 'bg-orange-50', iconColor: 'text-orange-600' },
    { icon: Rocket, label: 'Accelerators', value: '256', bgColor: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-card rounded-lg p-6 border border-border hover:border-primary hover:shadow-md transition-all cursor-pointer group">
          <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${stat.bgColor} mb-4 group-hover:scale-110 transition-transform`}>
            <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
          </div>
          <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
          <p className="text-sm text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
