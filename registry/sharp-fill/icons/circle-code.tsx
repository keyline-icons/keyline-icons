import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleCode({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M23 12C23 17.937 17.937 23 12 23C6.063 23 1 17.937 1 12C1 6.063 6.063 1 12 1C17.937 1 23 6.063 23 12ZM9.54 7.5L6.2407 11.3492C6.0854 11.5305 6 11.7613 6 12C6 12.2387 6.0854 12.4695 6.2407 12.6508L9.54 16.5L11.0586 15.1984L8.3171 12L11.0586 8.8016ZM14.46 7.5L12.9414 8.8016L15.6829 12L12.9414 15.1984L14.46 16.5L17.7593 12.6508C17.9146 12.4695 18 12.2387 18 12C18 11.7613 17.9146 11.5305 17.7593 11.3492Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
