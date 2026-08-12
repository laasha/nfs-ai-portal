

import React from 'react';

export type IconProps = React.SVGProps<SVGSVGElement>;

export const AppleLogo: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.82,10.32a4.23,4.23,0,0,0-2.93-2.1,4.35,4.35,0,0,0-4.7,2.3,4.35,4.35,0,0,0-4.7-2.3,4.23,4.23,0,0,0-2.93,2.1A4.76,4.76,0,0,0,5.18,15,4.5,4.5,0,0,0,9.4,19.23a4.4,4.4,0,0,0,2.1-1.34,4.4,4.4,0,0,0,2.1,1.34A4.5,4.5,0,0,0,18.82,15,4.76,4.76,0,0,0,18.82,10.32ZM13.5,6.08a2,2,0,0,1,1.13-1.46,1.87,1.87,0,0,1,2,.6A2,2,0,0,1,17,7a1.9,1.9,0,0,1-.22.88l-2.61-2A1.9,1.9,0,0,1,13.5,6.08Z"/>
    </svg>
);

const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <>{children}</>
);

export const Languages: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg></IconWrapper>
);
export const Sun: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></IconWrapper>
);
export const Moon: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></IconWrapper>
);
export const Command: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 14.76V3.24a1.24 1.24 0 0 0-1.24-1.24H4.48A1.24 1.24 0 0 0 3.24 3.24v10.52a1.24 1.24 0 0 0 1.24 1.24h8.04a1.24 1.24 0 0 0 1.24-1.24Z"/><path d="M14 14.76V3.24a1.24 1.24 0 0 0-1.24-1.24H4.48A1.24 1.24 0 0 0 3.24 3.24v10.52a1.24 1.24 0 0 0 1.24 1.24h8.04a1.24 1.24 0 0 0 1.24-1.24Z"/><path d="M14 14.76v5.52a1.24 1.24 0 0 1-1.24 1.24H4.48a1.24 1.24 0 0 1-1.24-1.24V9.24a1.24 1.24 0 0 1 1.24-1.24h8.04a1.24 1.24 0 0 1 1.24 1.24v5.52"/><path d="M20.76 9.24v10.52a1.24 1.24 0 0 1-1.24 1.24h-5.52"/><path d="M14 9.24v5.52a1.24 1.24 0 0 0 1.24 1.24h5.52a1.24 1.24 0 0 0 1.24-1.24V9.24a1.24 1.24 0 0 0-1.24-1.24h-5.52a1.24 1.24 0 0 0-1.24 1.24Z"/><path d="M9.24 8V3.24a1.24 1.24 0 0 0-1.24-1.24H4.48A1.24 1.24 0 0 0 3.24 3.24v4.76"/><path d="M9.24 8h5.52a1.24 1.24 0 0 1 1.24 1.24v5.52"/><path d="M8 8v5.52a1.24 1.24 0 0 0 1.24 1.24h5.52"/></svg></IconWrapper>
);
export const LogIn: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg></IconWrapper>
);
export const LogOut: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg></IconWrapper>
);
export const Wrench: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></IconWrapper>
);
export const Brain: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v1.2a1 1 0 0 0 .96 .995q.4.005.84.005c2.25 0 4.25.75 5.5 2.25s1.5 3.25 1.5 5.5c0 2.02-1 3.8-2.5 5.06-2.01 1.68-4.82 2.44-7.5 2.44-2.57 0-5.2-.7-7.25-2.25S2 14.5 2 12.25c0-1.5.38-2.91 1-4.06.4-1.07 1.05-2.03 1.88-2.88.9-.93 2-1.62 3.25-2.05.3-.1.63-.19.97-.26v-1.2A2.5 2.5 0 0 1 9.5 2Z"/><path d="M2.5 12.25c0 .28.22.5.5.5h18c.28 0 .5-.22.5-.5m-19-1.5c0-2.5 1.5-4.5 3.5-5.5m15 0c2 1 3.5 3 3.5 5.5"/></svg></IconWrapper>
);
export const Shield: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></IconWrapper>
);
export const Users: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></IconWrapper>
);
export const Search: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></IconWrapper>
);
export const ChevronRight: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg></IconWrapper>
);
export const Eye: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></IconWrapper>
);
export const Calculator: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg></IconWrapper>
);
export const FileText: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg></IconWrapper>
);
export const Presentation: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></svg></IconWrapper>
);
export const Target: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></IconWrapper>
);
export const GraduationCap: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12v5a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-5"/></svg></IconWrapper>
);
export const Lightbulb: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg></IconWrapper>
);
export const AlertTriangle: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></IconWrapper>
);
export const GitBranch: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg></IconWrapper>
);
export const X: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></IconWrapper>
);
export const Upload: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg></IconWrapper>
);
export const User: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></IconWrapper>
);
export const BookOpen: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></IconWrapper>
);
export const MousePointer: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="m13 13 6 6"/></svg></IconWrapper>
);
export const Trash2: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg></IconWrapper>
);
export const PlusCircle: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="8" x2="16" y1="12" y2="12"/></svg></IconWrapper>
);
export const FolderOpen: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2"/></svg></IconWrapper>
);
export const Zap: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></IconWrapper>
);
export const CheckCircle: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></IconWrapper>
);
export const Clock: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></IconWrapper>
);
export const RefreshCw: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg></IconWrapper>
);
export const PenTool: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg></IconWrapper>
);
export const RotateCcw: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg></IconWrapper>
);
export const RotateCw: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 0-9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M21 11h-5V6"/></svg></IconWrapper>
);
export const MinusCircle: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="8" y1="12" x2="16" y2="12" /></svg></IconWrapper>
);
export const Type: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 7 4 4 20 4 20 7" /><line x1="9" y1="20" x2="15" y2="20" /><line x1="12" y1="4" x2="12" y2="20" /></svg></IconWrapper>
);
export const FileCheck2: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"/><polyline points="14 2 14 8 20 8"/><path d="m3 15 2 2 4-4"/></svg></IconWrapper>
);
export const Package: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4a4.5 4.5 0 1 1-6.2-6.2"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg></IconWrapper>
);
export const Bot: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></IconWrapper>
);
export const PanelLeftClose: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg></IconWrapper>
);
export const PanelRightClose: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/></svg></IconWrapper>
);
export const Maximize: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></IconWrapper>
);
export const Copy: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg></IconWrapper>
);
export const Plus: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></IconWrapper>
);
export const Minus: React.FC<IconProps> = (props) => (
    <IconWrapper><svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg></IconWrapper>
);

export const ICONS: { [key: string]: React.FC<IconProps> } = {
  AppleLogo, Languages, Sun, Moon, Command, LogIn, LogOut, Wrench, Brain, Shield, Users, Search, ChevronRight, Eye, Calculator, FileText, Presentation, Target, GraduationCap, Lightbulb, AlertTriangle, GitBranch, X, Upload, User, BookOpen, MousePointer, Trash2, PlusCircle, FolderOpen, Zap, CheckCircle, Clock, RefreshCw, PenTool, RotateCcw, RotateCw, MinusCircle, Type, FileCheck2, Package, Bot, PanelLeftClose, PanelRightClose, Maximize, Copy, Plus, Minus,
};

export const getIcon = (name: string): React.FC<IconProps> => {
  return ICONS[name] || Brain; // Default to Brain icon
};
