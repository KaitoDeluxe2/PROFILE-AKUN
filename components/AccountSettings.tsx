
import React, { useState } from 'react';
import type { UserProfile, Theme } from '../types';
import { THEME } from '../types';
import { generateBio } from '../services/geminiService';

interface AccountSettingsProps {
  user: UserProfile;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
);

const SparklesIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M10.868 2.884c.321.64.321 1.405 0 2.045l-1.391 2.783-2.783 1.391c-.64.321-1.405.321-2.045 0l-1.391-2.783-2.783-1.391c-.64-.321-1.405-.321-2.045 0L-2.884 1.132c-.321-.64-.321-1.405 0-2.045l1.391-2.783 2.783-1.391c.64-.321 1.405-.321 2.045 0l1.391 2.783 2.783 1.391c.64.321 1.405.321 2.045 0l1.391-2.783 2.783-1.391c.64-.321 1.405-.321 2.045 0l1.391 2.783L17.116 8.87c.321.64.321 1.405 0 2.045l-1.391 2.783-2.783 1.391c-.64.321-1.405.321-2.045 0l-1.391-2.783-2.783-1.391c-.64-.321-1.405-.321-2.045 0l-1.391-2.783L2.884 7.132c-.321-.64-.321-1.405 0-2.045L4.275 2.305l2.783-1.391c.64-.321 1.405-.321 2.045 0l1.391 2.783L13.28 2.305c.321.64.321 1.405 0 2.045l-1.391 2.783-2.783 1.391c-.64.321-1.405.321-2.045 0L4.275 6.48l-1.391-2.783L.091 2.305c-.321-.64-.321-1.405 0-2.045L1.482-2.523l2.783-1.391c.64-.321 1.405-.321 2.045 0l1.391 2.783 2.783 1.391c.64.321 1.405.321 2.045 0z" transform="translate(2.94 2.94) scale(0.8)" />
    </svg>
);


const AccountSettings: React.FC<AccountSettingsProps> = ({ user, theme, setTheme }) => {
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [bio, setBio] = useState(user.bio);
    const [isGeneratingBio, setIsGeneratingBio] = useState(false);
    
    const handleGenerateBio = async () => {
        setIsGeneratingBio(true);
        try {
            const newBio = await generateBio(name);
            setBio(newBio);
        } catch(error) {
            console.error("Failed to generate bio:", error);
            // Optionally set a user-facing error message
        } finally {
            setIsGeneratingBio(false);
        }
    };

  const FormRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 items-center">
      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <div className="md:col-span-2">{children}</div>
    </div>
  );
  
  const FormInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input {...props} className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"/>
  );

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300">
      <div className="space-y-10">
        
        {/* Profile Information Section */}
        <section>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">Informasi Profil</h3>
          <div className="space-y-4">
             <FormRow label="Nama Lengkap"><FormInput type="text" value={name} onChange={(e) => setName(e.target.value)} /></FormRow>
             <FormRow label="Alamat Email"><FormInput type="email" value={email} onChange={(e) => setEmail(e.target.value)}/></FormRow>
             <FormRow label="Bio">
                <textarea 
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                ></textarea>
                <button 
                  onClick={handleGenerateBio} 
                  disabled={isGeneratingBio}
                  className="mt-2 flex items-center justify-center text-sm font-semibold px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed">
                  <SparklesIcon className="w-4 h-4 mr-2" />
                  {isGeneratingBio ? 'Membuat Bio...' : 'Buat Bio dengan AI'}
                </button>
             </FormRow>
          </div>
          <button className="mt-6 w-full sm:w-auto px-6 py-2 bg-primary-600 text-white font-semibold rounded-lg shadow-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-transform transform hover:scale-105">
            Simpan Perubahan
          </button>
        </section>

        {/* Tampilan Section */}
        <section>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">Tampilan</h3>
          <FormRow label="Tema Aplikasi">
            <div className="flex items-center space-x-2 p-1 bg-slate-100 dark:bg-slate-700 rounded-lg">
                <button
                    onClick={() => setTheme(THEME.Light)}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition ${theme === THEME.Light ? 'bg-white dark:bg-slate-800 shadow text-primary-600' : 'text-slate-600 dark:text-slate-300'}`}
                ><SunIcon /><span>Terang</span></button>
                <button
                    onClick={() => setTheme(THEME.Dark)}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition ${theme === THEME.Dark ? 'bg-white dark:bg-slate-900 shadow text-primary-500' : 'text-slate-600 dark:text-slate-300'}`}
                ><MoonIcon /><span>Gelap</span></button>
            </div>
          </FormRow>
        </section>
        
        {/* Danger Zone */}
        <section>
          <h3 className="text-lg font-bold text-red-600 dark:text-red-500 border-b border-red-200 dark:border-red-500/30 pb-2 mb-4">Zona Bahaya</h3>
          <div className="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-lg">
            <p className="text-sm text-red-800 dark:text-red-200">Tindakan ini tidak dapat diurungkan. Ini akan menghapus akun dan semua data terkait secara permanen.</p>
            <button className="mt-4 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition">
              Hapus Akun Saya
            </button>
          </div>
        </section>

      </div>
    </div>
  );
};

export default AccountSettings;
