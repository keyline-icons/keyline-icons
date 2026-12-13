import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TextTo3d({ size = 24, ...props }: IconProps) {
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
      <path d="M15.5528 9.1056C15.8343 8.9648 16.1657 8.9648 16.4472 9.1056L22.4472 12.1056C22.786 12.275 23 12.6212 23 13L23 19C23 19.3788 22.786 19.725 22.4472 19.8944L16.4472 22.8944C16.1657 23.0352 15.8343 23.0352 15.5528 22.8944L9.5528 19.8944C9.214 19.725 9 19.3788 9 19L9 13C9 12.6212 9.214 12.275 9.5528 12.1056L15.5528 9.1056Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 13.618L9 13C9 12.6212 9.214 12.275 9.5528 12.1056L15.5528 9.1056C15.8343 8.9648 16.1657 8.9648 16.4472 9.1056L22.4472 12.1056C22.786 12.275 23 12.6212 23 13L23 13.618L16.4472 16.8944C16.1657 17.0352 15.8343 17.0352 15.5528 16.8944L9 13.618Z" fill="currentColor" stroke="none"/>
      <path d="M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9"/>
    </svg>
  )
}
