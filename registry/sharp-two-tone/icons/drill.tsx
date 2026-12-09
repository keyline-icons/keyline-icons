import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Drill({ size = 24, ...props }: IconProps) {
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
      <path d="M5.7547 10.9941C3.1072 10.8662 1 8.6792 1 6C1 3.2386 3.2386 1 6 1L10.5 1L15 1C15.5523 1 16 1.4477 16 2L16 2.5L19 2.5C19.5523 2.5 20 2.9477 20 3.5L20 6L20 8.5C20 9.0523 19.5523 9.5 19 9.5L16 9.5L16 10C16 10.5523 15.5523 11 15 11L11.8951 11L11.5495 14.1104L10.9939 19.1104C10.9376 19.6169 10.5095 20 10 20L7.5 20L5 20C4.4477 20 4 19.5523 4 19C4 18.927 4.008 18.8543 4.0238 18.7831L5.0238 14.2831Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 2L15 2L15 10L6 10C3.7909 10 2 8.2091 2 6C2 3.7909 3.7909 2 6 2ZM15 3.5L19 3.5L19 8.5L15 8.5M19 6L23 6M7 10L5 19L10 19L11 10M10.5556 14L14 14M7.5 19C7.5 21 6 22 4 22L1 22"/>
    </svg>
  )
}
