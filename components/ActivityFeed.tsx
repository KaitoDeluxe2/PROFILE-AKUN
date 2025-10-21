
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Activity } from '../types';

interface ActivityFeedProps {
  activities: Activity[];
}

// Mock data for the chart
const engagementData = [
  { name: 'Juni', discussions: 2 },
  { name: 'Juli', discussions: 5 },
  { name: 'Ags', discussions: 3 },
  { name: 'Sep', discussions: 8 },
  { name: 'Okt', discussions: 3 },
  { name: 'Nov', discussions: 6 },
];

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  return (
    <div className="space-y-8">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Engagement Bulanan</h2>
            <div className="h-64">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={engagementData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                    <XAxis dataKey="name" tick={{ fill: 'currentColor' }} className="text-xs text-slate-500 dark:text-slate-400" />
                    <YAxis tick={{ fill: 'currentColor' }} className="text-xs text-slate-500 dark:text-slate-400" />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(30, 41, 59, 0.9)',
                            borderColor: 'rgba(100, 116, 139, 0.5)',
                            color: '#fff',
                            borderRadius: '0.5rem'
                        }}
                        cursor={{fill: 'rgba(100, 116, 139, 0.1)'}}
                    />
                    <Bar dataKey="discussions" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Aktivitas Diskusi Terakhir</h2>
            <ul className="space-y-4">
            {activities.map((activity) => (
                <li key={activity.id} className="border-l-4 border-primary-500 pl-4 py-2">
                <p className="text-slate-800 dark:text-slate-200">
                    Anda berkomentar: <span className="font-semibold">{activity.content}</span>
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Pada buku{' '}
                    <a href={activity.contextLink} className="text-primary-600 dark:text-primary-400 hover:underline">
                    {activity.context}
                    </a>{' '}
                    - {activity.timestamp.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
                </li>
            ))}
            </ul>
        </div>
    </div>
  );
};

export default ActivityFeed;
