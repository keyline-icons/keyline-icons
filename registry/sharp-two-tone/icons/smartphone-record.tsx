import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SmartphoneRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M5 1L19 1C19.5523 1 20 1.4477 20 2L20 11L8 11L8 23L5 23C4.4477 23 4 22.5523 4 22L4 2C4 1.4477 4.4477 1 5 1ZM15 13C17.7614 13 20 15.2386 20 18C20 20.7614 17.7614 23 15 23C12.2386 23 10 20.7614 10 18C10 15.2386 12.2386 13 15 13Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 11L19 2L5 2L5 22L8 22M9.5 6L14.5 6M15 14C17.2091 14 19 15.7909 19 18C19 20.2091 17.2091 22 15 22C12.7909 22 11 20.2091 11 18C11 15.7909 12.7909 14 15 14Z"/>
      <path d="M15 17C15.5523 17 16 17.4477 16 18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
