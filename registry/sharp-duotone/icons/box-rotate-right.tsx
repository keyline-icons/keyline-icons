import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxRotateRight({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11.5677 2.0983C11.7026 2.0336 11.8503 2 12 2C12.1497 2 12.2974 2.0336 12.4323 2.0983L18.1823 4.8552C18.5293 5.0215 18.75 5.3722 18.75 5.7569L18.75 12.1261C18.75 12.5109 18.5293 12.8615 18.1823 13.0278L12.4323 15.7847C12.2974 15.8494 12.1497 15.883 12 15.883C11.8503 15.883 11.7026 15.8494 11.5677 15.7847L5.8177 13.0278C5.4707 12.8615 5.25 12.5109 5.25 12.1261L5.25 5.7569C5.25 5.3722 5.4707 5.0215 5.8177 4.8552Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5.25 6.3749L5.25 5.7569C5.25 5.3722 5.4707 5.0215 5.8177 4.8552L11.5677 2.0983C11.7026 2.0336 11.8503 2 12 2C12.1497 2 12.2974 2.0336 12.4323 2.0983L18.1823 4.8552C18.5293 5.0215 18.75 5.3722 18.75 5.7569L18.75 6.3749L12.4472 9.5263C12.3084 9.5958 12.1552 9.6319 12 9.6319C11.8448 9.6319 11.6916 9.5958 11.5528 9.5263Z" fill="currentColor" stroke="none"/>
      <path d="M1.7264 16.5766C4.3031 19.3004 7.8559 20.8894 11.6039 20.9945C15.3518 21.0995 18.988 19.7119 21.7132 17.1367M16.8579 16.8579L22 16.8579L22 22"/>
    </svg>
  )
}
