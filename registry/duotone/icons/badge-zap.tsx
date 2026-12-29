import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BadgeZap({ size = 24, ...props }: IconProps) {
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
      <path d="M4.2218 4.222C5.216 3.228 6.5924 2.611 8.1109 2.611C9.1373 1.584 10.5345 1 12 1C13.4655 1 14.8627 1.584 15.8891 2.611C18.9267 2.611 21.3891 5.073 21.3891 8.111C22.4156 9.137 23 10.535 23 12C23 13.465 22.4156 14.863 21.3891 15.889C21.3891 18.927 18.9267 21.389 15.8891 21.389C14.8627 22.416 13.4655 23 12 23C10.5345 23 9.1373 22.416 8.1109 21.389C5.0733 21.389 2.6109 18.927 2.6109 15.889C1.5844 14.863 1 13.465 1 12C1 10.535 1.5844 9.137 2.6109 8.111C2.6109 6.592 3.2276 5.216 4.2218 4.222Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13.5 7.5L9 12L15 12L10.5 16.5"/>
    </svg>
  )
}
