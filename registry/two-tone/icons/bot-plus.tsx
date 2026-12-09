import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BotPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M13 4.618L13 8C13 8.5523 12.5523 9 12 9L7 9C5.8954 9 5 9.8954 5 11L5 18C5 19.1046 5.8954 20 7 20L17 20C18.1046 20 19 19.1046 19 18L19 13C19 12.4477 19.4477 12 20 12C20.5523 12 21 12.4477 21 13L21 13.5L22 13.5C22.5523 13.5 23 13.9477 23 14.5C23 15.0523 22.5523 15.5 22 15.5L21 15.5L21 18C21 20.2091 19.2091 22 17 22L7 22C4.7909 22 3 20.2091 3 18L3 15.5L2 15.5C1.4477 15.5 1 15.0523 1 14.5C1 13.9477 1.4477 13.5 2 13.5L3 13.5L3 11C3 8.7909 4.7909 7 7 7L11 7L11 4.618C10.6818 4.3335 10.5 3.9268 10.5 3.5C10.5 2.6716 11.1716 2 12 2C12.8284 2 13.5 2.6716 13.5 3.5C13.5 3.9268 13.3182 4.3335 13 4.618Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 12L9 13M15 12L15 13M9 17L15 17M19 3L19 9M16 6L22 6"/>
    </svg>
  )
}
