import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseArrowRight({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3857 3.207C11.7469 2.926 12.253 2.926 12.6142 3.207L13 3.5068L13 11L21 11L21 22C20.9998 22.5521 20.5521 23 20 23L16 23L16 19C16 16.7909 14.2091 15 12 15C9.7909 15 8 16.7909 8 19L8 23L4 23C3.4478 23 3.0002 22.5521 3 22L3 12.2666L2.2285 12.8672L1 11.2891Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M15 5L22 5M18.7071 1.7071L22 5L18.7071 8.2929"/>
    </svg>
  )
}
