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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4.222 4.222C5.216 3.228 6.592 2.611 8.111 2.611C9.137 1.584 10.535 1 12 1C13.465 1 14.863 1.584 15.889 2.611C18.927 2.611 21.389 5.073 21.389 8.111C22.416 9.137 23 10.535 23 12C23 13.465 22.416 14.863 21.389 15.889C21.389 18.927 18.927 21.389 15.889 21.389C14.863 22.416 13.465 23 12 23C10.535 23 9.137 22.416 8.111 21.389C5.073 21.389 2.611 18.927 2.611 15.889C1.584 14.863 1 13.465 1 12C1 10.535 1.584 9.137 2.611 8.111C2.611 6.592 3.228 5.216 4.222 4.222Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13.7929 7.2071L9 12L15 12L10.2071 16.7929"/>
    </svg>
  )
}
