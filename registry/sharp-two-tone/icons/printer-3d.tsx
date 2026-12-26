import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Printer3d({ size = 24, ...props }: IconProps) {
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
      <path d="M7 2C7 1.4477 7.4477 1 8 1L16 1C16.5523 1 17 1.4477 17 2L17 7C17 7.2652 16.8946 7.5196 16.7071 7.7071L13.7071 10.7071C13.5196 10.8946 13.2652 11 13 11L11 11C10.7348 11 10.4804 10.8946 10.2929 10.7071L7.2929 7.7071C7.1054 7.5196 7 7.2652 7 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 2L16 2L16 7L13 10L11 10L8 7L8 2ZM1 4L8 4M16 4L23 4M7 14L17 14M5 18L19 18M3 22L21 22"/>
    </svg>
  )
}
