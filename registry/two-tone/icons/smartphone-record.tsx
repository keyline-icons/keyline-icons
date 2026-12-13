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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M9 1L15 1C17.7614 1 20 3.2386 20 6L20 10C20 10.5523 19.5523 11 19 11L11 11C9.3431 11 8 12.3431 8 14L8 21.4641C8 21.8214 7.8094 22.1515 7.5 22.3301C7.1906 22.5088 6.8094 22.5088 6.5 22.3301C4.953 21.437 4 19.7863 4 18L4 6C4 3.2386 6.2386 1 9 1ZM15 13C17.7614 13 20 15.2386 20 18C20 20.7614 17.7614 23 15 23C12.2386 23 10 20.7614 10 18C10 15.2386 12.2386 13 15 13Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 21.4641L7 21.4641C5.7624 20.7496 5 19.4291 5 18L5 6C5 3.7909 6.7909 2 9 2L15 2C17.2091 2 19 3.7909 19 6L19 10M10.5 6L13.5 6M15 14C17.2091 14 19 15.7909 19 18C19 20.2091 17.2091 22 15 22C12.7909 22 11 20.2091 11 18C11 15.7909 12.7909 14 15 14Z"/>
      <path d="M15 17C15.5523 17 16 17.4477 16 18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
