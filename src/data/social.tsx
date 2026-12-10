import React from 'react';
import { Instagram } from 'lucide-react';
export const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true" {...props}>
    <path d="M12 3h2.2c1.2 1.8 3.2 3 5.3 3v2.4c-2.4-.1-4.6-1.1-6.5-2.7V14a4.5 4.5 0 1 1-3.6-4.4V12a2.3 2.3 0 1 0 1.6 2.2V3Z"/>
  </svg>
);
export const SnapchatIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true" {...props}>
    <path d="M12 2c2.7 0 4.9 2 5.2 4.6.1.8.5 1.3 1.1 1.7.7.5 1.3 1.1 1.3 2 0 1.1-1 1.6-2 1.8-.3.1-.6.2-.6.5s.3.5.6.6c.5.2 1.2.4 1.2.9s-.7.8-1.3.9c-.6.2-1.3.3-1.6.7-.5.6-.1 1.3-.7 1.8-.6.5-1.6.3-2.3.2-.7 0-1.4-.1-2-.1s-1.3.1-2 .1c-.7.1-1.7.3-2.3-.2-.6-.5-.1-1.2-.7-1.8-.3-.4-1-.6-1.6-.7-.6-.1-1.3-.4-1.3-.9s.7-.7 1.2-.9c.3-.1.6-.3.6-.6s-.3-.4-.6-.5c-1-.2-2-.7-2-1.8 0-.9.6-1.5 1.3-2 .6-.4 1-.9 1.1-1.7C7.1 4 9.3 2 12 2Z"/>
  </svg>
);
export const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/_rex.collections?igsh=a2VuYm5wZ3F6M2h4', Icon: Instagram },
  { name: 'TikTok', href: 'https://www.tiktok.com/@_rex.collections?_r=1&_t=ZS-92R62C9d56n', Icon: TikTokIcon },
  { name: 'Snapchat', href: 'https://snapchat.com/t/HgcqRUkA', Icon: SnapchatIcon },
];
