
import React from 'react';
import type { UserProfile } from '../types';
import StatCard from './StatCard';

interface ProfileHeaderProps {
  user: UserProfile;
}

const MessageSquareIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary-500"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);

const HeartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-pink-500"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-green-500"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user }) => {
  const joinDateFormatted = user.joinDate.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left">
        <img
          src={user.avatarUrl}
          alt={user.name}
          className="w-28 h-28 rounded-full border-4 border-slate-200 dark:border-slate-700 shadow-md"
        />
        <div className="md:ml-8 mt-4 md:mt-0 flex-grow">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">{user.name}</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">{user.email}</p>
          <p className="text-slate-500 dark:text-slate-400">NIM: {user.nim}</p>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-700 mt-6 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <StatCard icon={<MessageSquareIcon />} value={user.stats.discussions.toString()} label="Diskusi" />
          <StatCard icon={<HeartIcon />} value={user.stats.likes.toString()} label="Jumlah Suka" />
          <StatCard icon={<CalendarIcon />} value={joinDateFormatted} label="Bergabung" />
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
