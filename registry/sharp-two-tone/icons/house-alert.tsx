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
      <path d="M12.3857 3.207C12.7469 2.926 13.253 2.926 13.6142 3.207L14 3.5068L14 11L22 11L22 22C21.9999 22.5522 21.5522 23 21 23L5 23C4.4478 23 4.0001 22.5522 4 22L4 12.2666L3.2285 12.8672L2 11.2891Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2.6141 12.0785L3 11.7782L13 3.9963L13.3859 4.2966M5 10.2218L5 22L21 22L21 12L21 11M10 22L10 19C10 17.3431 11.3431 16 13 16C14.6569 16 16 17.3431 16 19L16 22M19 1L19 5"/>
      <path d="M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
