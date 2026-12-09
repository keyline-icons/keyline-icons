import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Fence({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5 19L5 7.2995C5 7.1953 5.0326 7.0937 5.0931 7.0089L7.0931 4.2089C7.2925 3.9297 7.7075 3.9297 7.9069 4.2089L9.9069 7.0089C9.9674 7.0937 10 7.1953 10 7.2995L10 19C10 19.5523 9.5523 20 9 20L6 20C5.4477 20 5 19.5523 5 19ZM14 19L14 7.2995C14 7.1953 14.0326 7.0937 14.0931 7.0089L16.0931 4.2089C16.2925 3.9297 16.7075 3.9297 16.9069 4.2089L18.9069 7.0089C18.9674 7.0937 19 7.1953 19 7.2995L19 19C19 19.5523 18.5523 20 18 20L15 20C14.4477 20 14 19.5523 14 19ZM2 9L5 9M10 9L14 9M19 9L22 9M2 15L5 15M10 15L14 15M19 15L22 15"/>
    </svg>
  )
}
