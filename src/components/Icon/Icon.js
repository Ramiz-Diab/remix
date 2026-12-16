const PATHS = {
  play: <path d="M7 4.6v14.8a1 1 0 0 0 1.5.86l12-7.4a1 1 0 0 0 0-1.72l-12-7.4A1 1 0 0 0 7 4.6Z" fill="currentColor" stroke="none" />,
  pause: <path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" fill="currentColor" stroke="none" />,
  previous: <path d="M6 5h2.4v14H6zM19 5.6v12.8a.8.8 0 0 1-1.24.67L9 12.7a.8.8 0 0 1 0-1.4l8.76-6.37A.8.8 0 0 1 19 5.6Z" fill="currentColor" stroke="none" />,
  next: <path d="M15.6 5H18v14h-2.4zM5 5.6v12.8a.8.8 0 0 0 1.24.67L15 12.7a.8.8 0 0 0 0-1.4L6.24 4.93A.8.8 0 0 0 5 5.6Z" fill="currentColor" stroke="none" />,
  bag: <path d="M5 8h14l1 12.2H4L5 8Zm3.5 0V7a3.5 3.5 0 0 1 7 0v1" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12.5 4.6 4.5L19 7.5" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  trash: <path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10.5 11v5M13.5 11v5" />,
  volume: <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4ZM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />,
};

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
