import type { Profile } from '@/types/scene'

export const PROFILE: Profile = {
  name:     'LUCA BRIEL',
  role:     'Graphic Designer · Motion · 3D',
  email:    'l_briel@bluewin.ch',
  location: 'Zürich, CH',
  bio:      'I design with precision and make things move with purpose. Trained in graphic design, drawn to the edges where print meets screen, static meets kinetic. Currently available for freelance work across brand identity, motion, and interactive 3D.',
  socials: [
    { label: 'BEHANCE',   url: 'https://behance.net' },
    { label: 'INSTAGRAM', url: 'https://instagram.com' },
    { label: 'LINKEDIN',  url: 'https://linkedin.com' },
  ],
  spec: [
    { label: 'BASED IN',  value: 'Zürich, CH' },
    { label: 'AVAILABLE', value: 'Yes' },
    { label: 'LANGUAGES', value: 'DE / EN' },
    { label: 'FOCUS',     value: 'Motion · 3D · Identity' },
  ],
}
