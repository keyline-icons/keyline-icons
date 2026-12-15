import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GitBranchOff({ size = 24, ...props }: IconProps) {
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
      <path d="M22 18C22 20.2091 20.2091 22 18 22C15.7909 22 14 20.2091 14 18C14 15.7909 15.7909 14 18 14C20.2091 14 22 15.7909 22 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 12.3431L6 9C6.0433 9.7788 6.2123 10.7597 6.5579 11.7853M6 9C7.6568 9 9 7.6569 9 6C9 4.3431 7.6568 3 6 3C4.3432 3 3 4.3431 3 6C3 7.6569 4.3432 9 6 9Z" strokeOpacity="0.4"/>
      <path d="M6 21L6 18M8.6276 15.3724C10.0198 16.8832 12.0663 18 15 18M18 21C19.6569 21 21 19.6569 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18C15 19.6569 16.3431 21 18 21ZM22 2L2 22"/>
    </svg>
  )
}
