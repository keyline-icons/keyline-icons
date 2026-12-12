import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FolderBan({ size = 24, ...props }: IconProps) {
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
      <path d="M6 3L8.6716 3C9.4672 3 10.2303 3.3161 10.7929 3.8787L12.1213 5.2071C12.3089 5.3946 12.5632 5.5 12.8284 5.5L18 5.5C19.4291 5.5 20.7496 6.2624 21.4641 7.5C21.5519 7.652 21.5981 7.8245 21.5981 8C21.5981 8.5523 21.1504 9 20.5981 9L13 9C11.3431 9 10 10.3431 10 12L10 20C10 20.5523 9.5523 21 9 21L6 21C3.7909 21 2 19.2091 2 17L2 7C2 4.7909 3.7909 3 6 3Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 20L6 20C4.3431 20 3 18.6569 3 17L3 7C3 5.3431 4.3431 4 6 4L8.6716 4C9.202 4 9.7107 4.2107 10.0858 4.5858L11.4142 5.9142C11.7893 6.2893 12.298 6.5 12.8284 6.5L18 6.5C19.1105 6.5 20.08 7.1033 20.5987 8M17 12C19.2091 12 21 13.7909 21 16C21 18.2091 19.2091 20 17 20C14.7909 20 13 18.2091 13 16C13 13.7909 14.7909 12 17 12ZM14.1716 13.1716L19.8284 18.8284"/>
    </svg>
  )
}
