import React from 'react';

export const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

export const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

export const LogoIcon = () => (
    <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        </svg>
    </div>
);

export const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

export const TwitterIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4 1.4-3.3 1.4H6.7c-1.4-1.4-1.4-2.8 0-4.2 2.8-2.8 7-2.8 9.8 0 1.4 1.4 2.8 1.4 4.2 0 1.4-1.4 1.4-2.8 0-4.2z"></path>
    </svg>
);


export const GoogleIcon = ({ className }: { className?: string }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.35 12.05C21.35 11.35 21.3 10.65 21.15 10H12V14H17.5C17.3 15.4 16.55 16.6 15.3 17.4V19.9H18.15C20.2 18.15 21.35 15.35 21.35 12.05Z" fill="#4285F4"/>
        <path d="M12 22C14.95 22 17.45 21.05 19.25 19.4L15.3 17.4C14.3 18.1 13.25 18.5 12 18.5C9.5 18.5 7.4 16.85 6.6 14.6H3.75V17.1C5.35 20.15 8.45 22 12 22Z" fill="#34A853"/>
        <path d="M6.6 14.6C6.35 13.9 6.2 13.2 6.2 12.5C6.2 11.8 6.35 11.1 6.6 10.4V7.9H3.75C2.9 9.4 2.5 10.9 2.5 12.5C2.5 14.1 2.9 15.6 3.75 17.1L6.6 14.6Z" fill="#FBBC05"/>
        <path d="M12 6.5C13.4 6.5 14.6 6.95 15.6 7.85L18.25 5.25C16.45 3.55 14.2 2.5 12 2.5C8.45 2.5 5.35 4.85 3.75 7.9L6.6 10.4C7.4 8.15 9.5 6.5 12 6.5Z" fill="#EA4335"/>
    </svg>
);

export const UserIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);