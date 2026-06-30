'use client';

import { Sidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import { StatsGrid } from '@/components/stats-grid';
import { IndustryExplorer } from '@/components/industry-explorer';
import { TechnologyExplorer } from '@/components/technology-explorer';
import { PopularUseCases } from '@/components/popular-use-cases';
import { RecentProjects } from '@/components/recent-projects';
import { useState } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeView, setActiveView] = useState<'dashboard' | 'projects'>('dashboard');

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 overflow-auto">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <main className="p-8">
          {activeView === 'dashboard' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">Welcome to Digital Capability Center</h1>
                <p className="text-muted-foreground">Your centralized hub to explore initiatives, technologies, use cases, and projects.</p>
              </div>
              <StatsGrid />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <IndustryExplorer />
                <TechnologyExplorer />
              </div>
              <PopularUseCases />
              <RecentProjects />
            </div>
          )}
          {activeView === 'projects' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">Projects</h1>
                <p className="text-muted-foreground">Explore and manage all your initiatives and projects.</p>
              </div>
              <RecentProjects />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
