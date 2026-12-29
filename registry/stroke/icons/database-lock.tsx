import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DatabaseLock({ size = 24, ...props }: IconProps) {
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
      <path d="M19 4C19 5.1046 15.4184 6 11 6C6.5816 6 3 5.1046 3 4C3 2.8954 6.5816 2 11 2C15.4184 2 19 2.8954 19 4ZM3 4L3 20C3 20.9319 5.5495 21.715 9 21.937C9.3271 21.958 9.6608 21.974 10 21.9843M19 9L19 4M3 12C3 12.9319 5.5495 13.715 9 13.937C9.3271 13.958 9.6608 13.974 10 13.9843M15 17L20 17C20.5523 17 21 17.4477 21 18L21 21C21 21.5523 20.5523 22 20 22L15 22C14.4477 22 14 21.5523 14 21L14 18C14 17.4477 14.4477 17 15 17ZM15.5 17L15.5 15C15.5 13.8954 16.3954 13 17.5 13C18.6046 13 19.5 13.8954 19.5 15L19.5 17"/>
    </svg>
  )
}
