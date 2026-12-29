import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SmartphoneSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M15 1C17.7614 1 20 3.2386 20 6L20 12C20 12.5523 19.5523 13 19 13L13 13C11.3431 13 10 14.3431 10 16L10 22C10 22.5523 9.5523 23 9 23C6.2386 23 4 20.7614 4 18L4 6C4 3.2386 6.2386 1 9 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13.5 6L10.5 6M18 18.5C18 19.8807 16.8807 21 15.5 21C14.1193 21 13 19.8807 13 18.5C13 17.1193 14.1193 16 15.5 16C16.8807 16 18 17.1193 18 18.5ZM17.5 20.5L19 22"/>
    </svg>
  )
}
