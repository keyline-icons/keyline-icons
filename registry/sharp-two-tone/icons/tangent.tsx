import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Tangent({ size = 24, ...props }: IconProps) {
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
      <path d="M9 4L11 4C11.5523 4 12 4.4477 12 5L12 9C12 9.5523 11.5523 10 11 10L7 10C6.4477 10 6 9.5523 6 9L6 5C6 4.4477 6.4477 4 7 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 5L11 5L11 9L7 9ZM7 7L2.5 7M11 7L21.5 7M8.5995 9C7.8924 9.7071 5.5 11.5 3 19L2.7721 19.6838M9.2396 9C11.0284 9.8944 16 12.75 19 19L19.2723 19.5673"/>
      <path d="M4 7C4 7.8284 3.3284 8.5 2.5 8.5C1.6716 8.5 1 7.8284 1 7C1 6.1716 1.6716 5.5 2.5 5.5C3.3284 5.5 4 6.1716 4 7ZM23 7C23 7.8284 22.3284 8.5 21.5 8.5C20.6716 8.5 20 7.8284 20 7C20 6.1716 20.6716 5.5 21.5 5.5C22.3284 5.5 23 6.1716 23 7Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
