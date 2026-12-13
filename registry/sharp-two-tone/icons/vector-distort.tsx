import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorDistort({ size = 24, ...props }: IconProps) {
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
      <path d="M2 1L7 1C7.5523 1 8 1.4477 8 2L8 7C8 7.5523 7.5523 8 7 8L2 8C1.4477 8 1 7.5523 1 7L1 2C1 1.4477 1.4477 1 2 1ZM17 4L22 4C22.5523 4 23 4.4477 23 5L23 10C23 10.5523 22.5523 11 22 11L17 11C16.4477 11 16 10.5523 16 10L16 5C16 4.4477 16.4477 4 17 4ZM14 16L19 16C19.5523 16 20 16.4477 20 17L20 22C20 22.5523 19.5523 23 19 23L14 23C13.4477 23 13 22.5523 13 22L13 17C13 16.4477 13.4477 16 14 16ZM4 12L9 12C9.5523 12 10 12.4477 10 13L10 18C10 18.5523 9.5523 19 9 19L4 19C3.4477 19 3 18.5523 3 18L3 13C3 12.4477 3.4477 12 4 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 2L7 2L7 7L2 7L2 2ZM17 5L22 5L22 10L17 10L17 5ZM14 17L19 17L19 22L14 22L14 17ZM4 13L9 13L9 18L4 18L4 13ZM7 5L17 7M18.875 10L17.125 17M14 18.5L9 16.5M6.0455 13L4.9545 7"/>
    </svg>
  )
}
