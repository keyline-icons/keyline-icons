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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M18 22C15.9289 22 14 20.0711 14 18C14 15.9289 15.9289 14 18 14C20.0711 14 22 15.9289 22 18C22 20.0711 20.0711 22 18 22ZM6 10C3.9289 10 2 8.0711 2 6C2 3.9289 3.9289 2 6 2C8.0711 2 10 3.9289 10 6C10 8.0711 8.0711 10 6 10Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M6 22L6 18M6 13.3431L6 9C6.0583 10.0496 6.3451 11.4664 6.9846 12.8649M8.6276 15.3724C10.0198 16.8832 12.0663 18 15 18L16 18M22.2929 1.7071L1.7071 22.2929"/>
    </svg>
  )
}
