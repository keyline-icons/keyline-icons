import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorTriangleCursor({ size = 24, ...props }: IconProps) {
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
      <path d="M2 1L7 1C7.5523 1 8 1.4477 8 2L8 7C8 7.5523 7.5523 8 7 8L2 8C1.4477 8 1 7.5523 1 7L1 2C1 1.4477 1.4477 1 2 1ZM17 1L22 1C22.5523 1 23 1.4477 23 2L23 7C23 7.5523 22.5523 8 22 8L17 8C16.4477 8 16 7.5523 16 7L16 2C16 1.4477 16.4477 1 17 1ZM2 16L7 16C7.5523 16 8 16.4477 8 17L8 22C8 22.5523 7.5523 23 7 23L2 23C1.4477 23 1 22.5523 1 22L1 17C1 16.4477 1.4477 16 2 16ZM18.2504 14.3369L22.3358 15.7933C22.7341 15.9352 23 16.3124 23 16.7352C23 17.1185 22.7809 17.4681 22.4358 17.6352L19.2713 19.1677L17.4856 22.4751C17.3111 22.7984 16.9732 23 16.6057 23C16.1773 23 15.7965 22.7271 15.6588 22.3215L12.8823 14.144C12.8471 14.0405 12.8292 13.9318 12.8292 13.8225C12.8292 13.2702 13.2769 12.8225 13.8292 12.8225C13.9436 12.8225 14.0572 12.8421 14.165 12.8806L18.2504 14.3369Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 2L7 2L7 7L2 7L2 2ZM17 2L22 2L22 7L17 7L17 2ZM2 17L7 17L7 22L2 22L2 17ZM7 4.5L17 4.5M4.5 7L4.5 17M16.6057 22L13.8292 13.8225L22 16.7352L18.5448 18.4084L16.6057 22Z"/>
    </svg>
  )
}
