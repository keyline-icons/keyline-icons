import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Files({ size = 24, ...props }: IconProps) {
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
      <path d="M16 4L16 2L3 2L3 17L5 17" strokeOpacity="0.4"/>
      <path d="M7 14.5L7 22C7 22.5523 7.4477 23 8 23L21 23C21.5523 23 22 22.5523 22 22L22 13C22 12.7348 21.8946 12.4804 21.7071 12.2929L15.7071 6.2929C15.5196 6.1054 15.2652 6 15 6L8 6C7.4477 6 7 6.4477 7 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14 6L15.4142 6L22 12.5858L22 14L14 14ZM16 9.4142L16 12L18.5858 12Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
