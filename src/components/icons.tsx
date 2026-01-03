import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 8v4l3 3" />
      <path d="M12 22a10 10 0 1 0-10-10" />
      <path d="M16 2.05A9.95 9.95 0 0 1 22 12" />
      <path d="M18 5.5V2.5" />
      <path d="M21.5 4H18.5" />
    </svg>
  );
}
