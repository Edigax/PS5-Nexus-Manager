import React from 'react'

export default function LogoIcon({ className = "w-6 h-6" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon points="18 26 26 18 40 32 32 40 18 26" fill="#7c86ff" />
      <polygon points="18 74 32 60 40 68 26 82 18 74" fill="#7c86ff" />
      <polygon points="60 32 74 18 82 26 68 40 60 32" fill="#7c86ff" />
      <polygon points="60 68 68 60 82 74 74 82 60 68" fill="#7c86ff" />
      <path
        fill="#ffffff"
        d="M45,55h4v-4h-4V55ZM51,55h4v-4h-4V55ZM45,49h4v-4h-4V49ZM51,49h4v-4h-4V49ZM43,59q-.83,0-1.41-.59t-.59-1.41v-14q0-.83.59-1.41.59-.58,1.41-.59h14q.83,0,1.41.59.58.59.59,1.41v14q0,.82-.59,1.41-.59.59-1.41.59H43ZM43,57h14v-14h-14V57ZM43,43v14V43Z"
      />
    </svg>
  )
}
