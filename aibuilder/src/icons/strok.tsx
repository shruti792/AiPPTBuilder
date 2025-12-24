import React from 'react'

export const StrokeEarth = () => {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-muted-foreground"
    >
      {/* Outer circle */}
      <circle cx="12" cy="12" r="10" />

      {/* Horizontal line */}
      <path d="M2 12h20" />

      {/* Vertical curved lines */}
      <path d="M12 2a15 15 0 0 1 0 20" />
      <path d="M12 2a15 15 0 0 0 0 20" />
    </svg>
  )
}
