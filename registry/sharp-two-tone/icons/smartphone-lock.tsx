import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SmartphoneLock({ size = 24, ...props }: IconProps) {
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
      <path d="M11 17C11 16.4477 11.4477 16 12 16L19 16C19.5523 16 20 16.4477 20 17L20 22C20 22.5523 19.5523 23 19 23L12 23C11.4477 23 11 22.5523 11 22L11 17Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 10.5L19 2L5 2L5 22L9 22M9.5 6L14.5 6M12 17L19 17L19 22L12 22L12 17ZM13.5 17L13.5 15C13.5 13.8954 14.3954 13 15.5 13C16.6046 13 17.5 13.8954 17.5 15L17.5 17"/>
    </svg>
  )
}
