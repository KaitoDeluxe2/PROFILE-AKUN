
import React, { useState, useEffect } from 'react';
import type { UserProfile, Activity, Theme } from './types';
import { THEME } from './types';
import ProfileHeader from './components/ProfileHeader';
import ActivityFeed from './components/ActivityFeed';
import AccountSettings from './components/AccountSettings';
import TabButton from './components/TabButton';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'activity' | 'settings'>('activity');
  const [theme, setTheme] = useState<Theme>(THEME.Light);

  useEffect(() => {
    if (theme === THEME.Dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const mockUser: UserProfile = {
    name: 'EDU',
    email: 'edumail@gmail.com',
    nim: '3312301004',
    avatarUrl: 'https://i.pravatar.cc/150?u=edu',
    joinDate: new Date('2025-10-07T00:00:00Z'),
    stats: {
      discussions: 3,
      likes: 1,
    },
    bio: 'Seorang mahasiswa yang antusias dan pembelajar seumur hidup dengan hasrat untuk teknologi dan diskusi yang mendalam. Selalu mencari cara untuk memperluas wawasan dan berkontribusi dalam percakapan yang bermakna.',
  };

  const mockActivities: Activity[] = [
    {
      id: 1,
      type: 'comment',
      content: '"halo"',
      context: 'Pembunuhan di Orient Express',
      contextLink: '#',
      timestamp: new Date('2025-10-20T15:34:00Z'),
    },
    {
      id: 2,
      type: 'comment',
      content: '"oke"',
      context: 'Pembunuhan di Orient Express',
      contextLink: '#',
      timestamp: new Date('2025-10-07T13:35:00Z'),
    },
    {
      id: 3,
      type: 'comment',
      content: '"hia"',
      context: 'Pembunuhan di Orient Express',
      contextLink: '#',
      timestamp: new Date('2025-10-07T13:11:00Z'),
    },
  ];

  const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
  );

  return (
    <div className="bg-slate-100 dark:bg-slate-900 min-h-screen text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-5xl">
        <header className="mb-6">
          <button className="flex items-center text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
            <ArrowLeftIcon />
            Kembali ke Dashboard
          </button>
        </header>

        <main>
          <ProfileHeader user={mockUser} />
          
          <div className="mt-8 border-b border-slate-200 dark:border-slate-700">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
              <TabButton
                label="Aktivitas Diskusi"
                isActive={activeTab === 'activity'}
                onClick={() => setActiveTab('activity')}
              />
              <TabButton
                label="Pengaturan Akun"
                isActive={activeTab === 'settings'}
                onClick={() => setActiveTab('settings')}
              />
            </nav>
          </div>

          <div className="mt-8">
            {activeTab === 'activity' && <ActivityFeed activities={mockActivities} />}
            {activeTab === 'settings' && <AccountSettings user={mockUser} theme={theme} setTheme={setTheme} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
