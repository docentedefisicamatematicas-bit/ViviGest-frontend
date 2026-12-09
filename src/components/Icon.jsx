const paths = {
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  building: <path d="M4 21V5l8-3 8 3v16M8 9h2m4 0h2m-8 4h2m4 0h2m-8 4h2m4 0h2M2 21h20" />,
  calendar: <path d="M6 2v3m12-3v3M3 9h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  clipboard: <path d="M9 5h6m-6 0a2 2 0 1 0 0-4h6a2 2 0 1 0 0 4m-6 0H5v17h14V5h-4M8 11h8m-8 5h5" />,
  grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
  home: <path d="m3 11 9-8 9 8v10h-6v-6H9v6H3Z" />,
  logout: <path d="M10 17l5-5-5-5m5 5H3m10-9h7v18h-7" />,
  people: (
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.87m-2-12a4 4 0 0 1 0 7.75" />
  ),
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm-3-10 2 2 4-5" />,
  spark: <path d="m12 3 1.3 4.2L17 9l-3.7 1.8L12 15l-1.3-4.2L7 9l3.7-1.8L12 3Z" />,
  tools: (
    <path d="m14.7 6.3 3-3a4 4 0 0 1-5 5l-7.4 7.4a2.1 2.1 0 0 0 3 3l7.4-7.4a4 4 0 0 0 5-5l-3 3-3-3Z" />
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  package: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 5v10l9 5 9-5V8m-9 5v10" />,
  car: <path d="m5 11 2-5h10l2 5M3 11h18v7H3zM6 18v2m12-2v2M7 14h.01M17 14h.01" />,
  money: <path d="M12 2v20m5-16H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Zm-8 12h4" />,
  file: <path d="M5 2h9l5 5v15H5zM14 2v6h6M8 13h8m-8 4h8" />,
  user: <path d="M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  qr: <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3" />,
  alert: <path d="M12 3 2 21h20L12 3Zm0 6v5m0 3h.01" />,
  megaphone: <path d="m3 11 14-6v14L3 13v-2Zm14-2 4-2v10l-4-2M6 14l2 7h4l-2-6" />,
}
export function Icon({ name, className = 'size-5' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

export default Icon;