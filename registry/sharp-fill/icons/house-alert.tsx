import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseAlert({ size = 24, ...props }: IconProps) {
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
      <path d="M12.3857 3.207C12.7469 2.926 13.253 2.926 13.6142 3.207L14 3.5068L14 11L22 11L22 22C21.9998 22.5521 21.5521 23 21 23L17 23L17 19C17 16.7909 15.2091 15 13 15C10.7909 15 9 16.7909 9 19L9 23L5 23C4.4478 23 4.0002 22.5521 4 22L4 12.2666L3.2285 12.8672L2 11.2891Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M19 1L19 5"/>
      <path d="M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
