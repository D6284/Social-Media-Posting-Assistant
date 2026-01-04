
import React from 'react';
import { TranslationStrings, Sermon, Event } from './types';

export const TRANSLATIONS: Record<'en' | 'fr', TranslationStrings> = {
  en: {
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    sermons: 'Sermons',
    giving: 'Giving',
    prayer: 'Prayer',
    testimonies: 'Testimonies',
    membership: 'Members',
    contact: 'Contact',
    live: 'Live Stream',
    welcome: 'Welcome to Glorious Church',
    tagline: 'Experiencing the Power of His Presence and the Glory of His Word.',
    joinUs: 'Join Our Community',
    donate: 'Secure Online Giving',
    pastorMessage: 'A Message from our Pastor',
    language: 'Language',
    search: 'Search sermons...'
  },
  fr: {
    home: 'Accueil',
    about: 'À propos',
    services: 'Services',
    sermons: 'Sermons',
    giving: 'Dons',
    prayer: 'Prière',
    testimonies: 'Témoignages',
    membership: 'Membres',
    contact: 'Contact',
    live: 'En Direct',
    welcome: 'Bienvenue à l\'Église Glorieuse',
    tagline: 'Vivre la Puissance de Sa Présence et la Gloire de Sa Parole.',
    joinUs: 'Rejoignez-nous',
    donate: 'Don en ligne sécurisé',
    pastorMessage: 'Message de notre Pasteur',
    language: 'Langue',
    search: 'Rechercher des sermons...'
  }
};

export const MOCK_SERMONS: Sermon[] = [
  {
    id: '1',
    title: 'The Unfailing Grace',
    speaker: 'Pastor John Doe',
    date: '2024-05-12',
    category: 'Grace',
    thumbnail: 'https://picsum.photos/seed/sermon1/400/225'
  },
  {
    id: '2',
    title: 'Walking in Authority',
    speaker: 'Evangelist Sarah Smith',
    date: '2024-05-05',
    category: 'Prophecy',
    thumbnail: 'https://picsum.photos/seed/sermon2/400/225'
  },
  {
    id: '3',
    title: 'Divine Healing',
    speaker: 'Pastor John Doe',
    date: '2024-04-28',
    category: 'Healing',
    thumbnail: 'https://picsum.photos/seed/sermon3/400/225'
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Night of Glory',
    date: 'May 24, 2024',
    time: '7:00 PM',
    location: 'Main Sanctuary',
    description: 'A special night of worship and prophetic release.',
    image: 'https://picsum.photos/seed/event1/800/400'
  },
  {
    id: 'e2',
    title: 'Youth Summit 2024',
    date: 'June 15, 2024',
    time: '10:00 AM',
    location: 'Community Hall',
    description: 'Empowering the next generation for Christ.',
    image: 'https://picsum.photos/seed/event2/800/400'
  }
];
