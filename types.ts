
export type Language = 'en' | 'fr';

export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  videoUrl?: string;
  audioUrl?: string;
  notesUrl?: string;
  category: 'Worship' | 'Grace' | 'Healing' | 'Prophecy' | 'Evangelism';
  thumbnail: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export interface Testimony {
  id: string;
  author: string;
  content: string;
  date: string;
  approved: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  department?: string;
  role: 'member' | 'admin';
}

export interface TranslationStrings {
  home: string;
  about: string;
  services: string;
  sermons: string;
  giving: string;
  prayer: string;
  testimonies: string;
  membership: string;
  contact: string;
  live: string;
  welcome: string;
  tagline: string;
  joinUs: string;
  donate: string;
  pastorMessage: string;
  language: string;
  search: string;
}
