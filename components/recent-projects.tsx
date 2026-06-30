import { ChevronRight, Play, CheckCircle2, Zap, Users } from 'lucide-react';

export function RecentProjects() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'In Progress':
        return Play;
      case 'Completed':
        return CheckCircle2;
      case 'In Development':
        return Zap;
      default:
        return Play;
    }
  };

  const projects = [
    {
      name: 'Customer 360 Platform',
      status: 'In Progress',
      statusColor: 'bg-orange-50 text-orange-700',
      statusIcon: Play,
      progress: 65,
      members: 8,
      techs: ['React', 'AWS'],
    },
    {
      name: 'Insurance Policy Hub',
      status: 'Completed',
      statusColor: 'bg-green-50 text-green-700',
      statusIcon: CheckCircle2,
      progress: 100,
      members: 5,
      techs: ['Azure', 'Mendix'],
    },
    {
      name: 'Manufacturing App',
      status: 'In Development',
      statusColor: 'bg-blue-50 text-blue-700',
      statusIcon: Zap,
      progress: 40,
      members: 6,
      techs: ['React', 'AWS'],
    },
    {
      name: 'Healthcare Provider Portal',
      status: 'Completed',
      statusColor: 'bg-green-50 text-green-700',
      statusIcon: CheckCircle2,
      progress: 100,
      members: 10,
      techs: ['React', 'AWS'],
    },
    {
      name: 'Retail Store Management',
      status: 'Completed',
      statusColor: 'bg-green-50 text-green-700',
      statusIcon: CheckCircle2,
      progress: 55,
      members: 4,
      techs: ['Mendix', 'Appian'],
    },
    {
      name: 'Digital Commerce Platform',
      status: 'In Development',
      statusColor: 'bg-blue-50 text-blue-700',
      statusIcon: Zap,
      progress: 75,
      members: 7,
      techs: ['React', 'Azure'],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Recently Added Projects</h2>
        <button className="flex items-center gap-1 text-primary hover:opacity-80 transition-opacity text-sm font-medium">
          View all projects
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="bg-card rounded-lg p-6 border border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">{project.name}</h3>
              </div>
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${project.statusColor} ml-2 flex-shrink-0`}>
                <project.statusIcon className="w-3 h-3" />
                {project.status}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">{project.progress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary to-accent rounded-full h-2.5 transition-all"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 mb-4 pt-2 border-t border-border">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="w-4 h-4" />
                <p className="text-xs">{project.members} members</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.techs.map((tech, techIdx) => (
                <span key={techIdx} className="text-xs bg-secondary text-foreground px-2 py-1 rounded font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
