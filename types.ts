
export interface UserProfile {
  name: string;
  email: string;
  nim: string;
  avatarUrl: string;
  joinDate: Date;
  stats: {
    discussions: number;
    likes: number;
  };
  bio: string;
}

export interface Activity {
  id: number;
  type: 'comment';
  content: string;
  context: string;
  contextLink: string;
  timestamp: Date;
}

export enum THEME {
  Light = 'light',
  Dark = 'dark',
}

export type Theme = THEME.Light | THEME.Dark;
