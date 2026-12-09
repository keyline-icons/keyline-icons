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
      <path d="M13 4.618L13 8C13 8.5523 12.5523 9 12 9L7 9C5.8954 9 5 9.8954 5 11L5 18C5 19.1046 5.8954 20 7 20L17 20C18.1046 20 19 19.1046 19 18L19 13C19 12.4477 19.4477 12 20 12C20.5523 12 21 12.4477 21 13L21 13.5L22 13.5C22.5523 13.5 23 13.9477 23 14.5C23 15.0523 22.5523 15.5 22 15.5L21 15.5L21 18C21 20.2091 19.2091 22 17 22L7 22C4.7909 22 3 20.2091 3 18L3 15.5L2 15.5C1.4477 15.5 1 15.0523 1 14.5C1 13.9477 1.4477 13.5 2 13.5L3 13.5L3 11C3 8.7909 4.7909 7 7 7L11 7L11 4.618C10.6818 4.3335 10.5 3.9268 10.5 3.5C10.5 2.6716 11.1716 2 12 2C12.8284 2 13.5 2.6716 13.5 3.5C13.5 3.9268 13.3182 4.3335 13 4.618ZM10 12L10 13C10 13.5523 9.5523 14 9 14C8.4477 14 8 13.5523 8 13L8 12C8 11.4477 8.4477 11 9 11C9.5523 11 10 11.4477 10 12ZM16 12L16 13C16 13.5523 15.5523 14 15 14C14.4477 14 14 13.5523 14 13L14 12C14 11.4477 14.4477 11 15 11C15.5523 11 16 11.4477 16 12ZM9 16L15 16C15.5523 16 16 16.4477 16 17C16 17.5523 15.5523 18 15 18L9 18C8.4477 18 8 17.5523 8 17C8 16.4477 8.4477 16 9 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 3L19 9M16 6L22 6"/>
    </svg>
  )
}
