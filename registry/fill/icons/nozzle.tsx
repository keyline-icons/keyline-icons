import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Nozzle({ size = 24, ...props }: IconProps) {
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
      <path d="M18.7676 10.8229L13.1451 17.4688C12.546 18.1771 11.454 18.1771 10.8548 17.4687L5.2324 10.8229C5.156 10.7327 5.1141 10.6182 5.1141 10.5C5.1141 10.2239 5.338 10 5.6141 10L18.3859 10C18.662 10 18.8859 10.2239 18.8859 10.5C18.8859 10.6182 18.844 10.7327 18.7676 10.8229ZM4 7.5L4 4C4 2.8954 4.8954 2 6 2L18 2C19.1046 2 20 2.8954 20 4L20 7.5C20 7.7761 19.7761 8 19.5 8L4.5 8C4.2239 8 4 7.7761 4 7.5Z" fill="currentColor" stroke="none"/>
      <path d="M3 21L21 21"/>
    </svg>
  )
}
