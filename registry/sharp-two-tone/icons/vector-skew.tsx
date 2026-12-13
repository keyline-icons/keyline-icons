import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorSkew({ size = 24, ...props }: IconProps) {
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
      <path d="M7 1L12 1C12.5523 1 13 1.4477 13 2L13 7C13 7.5523 12.5523 8 12 8L7 8C6.4477 8 6 7.5523 6 7L6 2C6 1.4477 6.4477 1 7 1ZM17 1L22 1C22.5523 1 23 1.4477 23 2L23 7C23 7.5523 22.5523 8 22 8L17 8C16.4477 8 16 7.5523 16 7L16 2C16 1.4477 16.4477 1 17 1ZM12 16L17 16C17.5523 16 18 16.4477 18 17L18 22C18 22.5523 17.5523 23 17 23L12 23C11.4477 23 11 22.5523 11 22L11 17C11 16.4477 11.4477 16 12 16ZM2 16L7 16C7.5523 16 8 16.4477 8 17L8 22C8 22.5523 7.5523 23 7 23L2 23C1.4477 23 1 22.5523 1 22L1 17C1 16.4477 1.4477 16 2 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 2L12 2L12 7L7 7L7 2ZM17 2L22 2L22 7L17 7L17 2ZM12 17L17 17L17 22L12 22L12 17ZM2 17L7 17L7 22L2 22L2 17ZM12 4.5L17 4.5M18.6667 7L15.3333 17M12 19.5L7 19.5M5.3333 17L8.6667 7"/>
    </svg>
  )
}
