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
      <path d="M18 18L5 18C2.7908 18 1 16.2092 1 14L1 6C1 4.64 1.6787 3.4385 2.7158 2.7158ZM19 2C21.2092 2 23 3.7908 23 6L23 14C23 14.8815 22.7149 15.6964 22.2318 16.3575C22.0594 16.5933 21.7926 16.742 21.5014 16.7645C21.2102 16.787 20.9238 16.6811 20.7172 16.4746L7.9497 3.7071C7.6637 3.4211 7.5782 2.991 7.733 2.6173C7.8878 2.2436 8.2524 2 8.6569 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M17 17L5 17C3.3431 17 2 15.6569 2 14L2 6C2 4.9153 2.5756 3.965 3.4381 3.4381M12 17L12 21M8 21L16 21M2 2L22 22"/>
    </svg>
  )
}
