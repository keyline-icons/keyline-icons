import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CarDoor({ size = 24, ...props }: IconProps) {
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
      <path d="M2 19L2 11L3.4488 4.561C3.6541 3.6484 4.4646 3 5.4 3L10.3361 3C11.0244 3 11.6917 3.2367 12.2262 3.6703L21.4451 11.1498C21.7961 11.4346 22 11.8625 22 12.3146L22 18C22 19.6569 20.6569 21 19 21L4 21C2.8954 21 2 20.1046 2 19ZM2 11L21.2 11M6 15L9 15"/>
    </svg>
  )
}
