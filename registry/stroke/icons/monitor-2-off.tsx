import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Monitor2Off({ size = 24, ...props }: IconProps) {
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
      <path d="M8.6569 3L19 3C20.6569 3 22 4.3431 22 6L22 14C22 14.6608 21.7863 15.2718 21.4243 15.7675M17 17L5 17C3.3431 17 2 15.6569 2 14L2 6C2 4.9153 2.5756 3.965 3.4381 3.4381M12 17L12 21M8 21L16 21M2 2L22 22"/>
    </svg>
  )
}
