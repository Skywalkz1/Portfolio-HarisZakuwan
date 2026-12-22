import { withBasePath } from '@/lib/assets';

export function IssuerLogo({
  issuer,
  className = 'h-5 w-5 shrink-0',
}: {
  issuer: string;
  className?: string;
}) {
  const normalized = issuer.toLowerCase();

  if (normalized.startsWith('google cloud')) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        data-issuer-logo="google-cloud"
        className={className}
      >
        <path
          fill="#EA4335"
          d="M12.19 6.32a4.68 4.68 0 0 1 3.31 1.37l2.47-2.47A8.15 8.15 0 0 0 4.55 8.43l2.92 2.26a4.71 4.71 0 0 1 4.72-4.37Z"
        />
        <path
          fill="#4285F4"
          d="M19.65 11.18a5.02 5.02 0 0 0-3.36-1.3h-.08a4.96 4.96 0 0 0-.71.05l-.66-1.46-2.65 2.65a4.68 4.68 0 0 1 4.1 2.4h.01a1.94 1.94 0 0 1 0 3.88H12.2v3.32h4.1a5.26 5.26 0 0 0 3.35-9.54Z"
        />
        <path
          fill="#34A853"
          d="M7.47 17.4a4.7 4.7 0 0 1-2.55-1.08l-2.44 2.44A8.13 8.13 0 0 0 7.47 20.7H12.2v-3.3H7.47Z"
        />
        <path
          fill="#FBBC05"
          d="M7.47 10.69 4.55 8.43A8.16 8.16 0 0 0 2.48 18.76l2.44-2.44a4.7 4.7 0 0 1 2.55-5.63Z"
        />
      </svg>
    );
  }

  if (normalized.startsWith('google')) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        data-issuer-logo="google"
        className={className}
      >
        <path
          fill="#4285F4"
          d="M21.6 12.23c0-.72-.06-1.42-.19-2.09H12v3.96h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.23c1.89-1.74 2.99-4.3 2.99-7.39Z"
        />
        <path
          fill="#34A853"
          d="M12 22c2.7 0 4.96-.9 6.61-2.38l-3.23-2.5c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.58A10 10 0 0 0 12 22Z"
        />
        <path
          fill="#FBBC05"
          d="M6.41 13.96A5.97 5.97 0 0 1 6.1 12c0-.68.12-1.34.31-1.96V7.46H3.07A10 10 0 0 0 2 12c0 1.61.39 3.14 1.07 4.54l3.34-2.58Z"
        />
        <path
          fill="#EA4335"
          d="M12 5.92c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.95 2.92 14.7 2 12 2a10 10 0 0 0-8.93 5.46l3.34 2.58C7.2 7.68 9.4 5.92 12 5.92Z"
        />
      </svg>
    );
  }

  if (normalized.startsWith('ibm')) {
    return (
      <svg
        viewBox="0 0 48 20"
        aria-hidden="true"
        data-issuer-logo="ibm"
        className="h-4 w-9 shrink-0"
      >
        <text
          x="24"
          y="15.5"
          textAnchor="middle"
          fill="#0F62FE"
          fontSize="16"
          fontWeight="800"
          letterSpacing="1.5"
          fontFamily="Georgia, serif"
        >
          IBM
        </text>
        <g stroke="var(--surface)" strokeWidth="1.15" opacity="0.65">
          <line x1="2" y1="4.5" x2="46" y2="4.5" />
          <line x1="2" y1="7.5" x2="46" y2="7.5" />
          <line x1="2" y1="10.5" x2="46" y2="10.5" />
          <line x1="2" y1="13.5" x2="46" y2="13.5" />
        </g>
      </svg>
    );
  }

  if (normalized.startsWith('microsoft')) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        data-issuer-logo="microsoft"
        className={className}
      >
        <rect x="2" y="2" width="9.3" height="9.3" fill="#F25022" />
        <rect x="12.7" y="2" width="9.3" height="9.3" fill="#7FBA00" />
        <rect x="2" y="12.7" width="9.3" height="9.3" fill="#00A4EF" />
        <rect x="12.7" y="12.7" width="9.3" height="9.3" fill="#FFB900" />
      </svg>
    );
  }

  if (normalized.includes('scrimba')) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        data-issuer-logo="scrimba"
        className={className}
      >
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#2B283A" />
        <rect
          x="6.5"
          y="10.2"
          width="6.5"
          height="3.2"
          rx="1.6"
          fill="#A78BFA"
        />
        <rect
          x="10.8"
          y="6.2"
          width="6.8"
          height="3.2"
          rx="1.6"
          fill="#FFFFFF"
        />
        <rect
          x="7.2"
          y="14.6"
          width="9.6"
          height="3.2"
          rx="1.6"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (normalized.includes('usm')) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={withBasePath('/images/usm-logo.png')}
        alt=""
        aria-hidden="true"
        data-issuer-logo="usm"
        className={`${className} object-contain`}
      />
    );
  }

  return null;
}
