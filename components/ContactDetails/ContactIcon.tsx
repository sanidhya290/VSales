type ContactIconProps = { type: 'phone' | 'mail' | 'location'; size?: number };

export default function ContactIcon({ type, size = 21 }: ContactIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false"
         fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {type === 'phone' && <path d="M7 3h3l1.5 5-2.2 1.8a12 12 0 0 0 4.9 4.9l1.8-2.2 5 1.5v3a3 3 0 0 1-3.3 3 17 17 0 0 1-14.7-14.7A3 3 0 0 1 7 3Z" />}
      {type === 'mail' && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>}
      {type === 'location' && <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
    </svg>
  );
}
