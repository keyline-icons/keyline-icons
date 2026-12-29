import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WalletSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M12 21L12 12L3 12C2.4477 12 2 11.5523 2 11L2 5C2 3.3431 3.3431 2 5 2L18 2C18.5523 2 19 2.4477 19 3L19 6L21 6C21.5523 6 22 6.4477 22 7L22 21C22 21.5523 21.5523 22 21 22L13 22C12.4477 22 12 21.5523 12 21Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 4C4.4477 4 4 4.4477 4 5C4 5.5523 4.4477 6 5 6L17 6L17 4ZM16 12L16 16L20 16L20 12Z" fill="currentColor" stroke="none"/>
      <path d="M8 17.5C8 18.8807 6.8807 20 5.5 20C4.1193 20 3 18.8807 3 17.5C3 16.1193 4.1193 15 5.5 15C6.8807 15 8 16.1193 8 17.5ZM7.2678 19.2678L9.2929 21.2929"/>
    </svg>
  )
}
