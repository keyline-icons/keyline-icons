import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorCircle({ size = 24, ...props }: IconProps) {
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
      <path d="M3.5 2.5L6 2.5C6.5523 2.5 7 2.9477 7 3.5L7 6C7 6.5523 6.5523 7 6 7L3.5 7C2.9477 7 2.5 6.5523 2.5 6L2.5 3.5C2.5 2.9477 2.9477 2.5 3.5 2.5ZM18 2.5L20.5 2.5C21.0523 2.5 21.5 2.9477 21.5 3.5L21.5 6C21.5 6.5523 21.0523 7 20.5 7L18 7C17.4477 7 17 6.5523 17 6L17 3.5C17 2.9477 17.4477 2.5 18 2.5ZM18 17L20.5 17C21.0523 17 21.5 17.4477 21.5 18L21.5 20.5C21.5 21.0523 21.0523 21.5 20.5 21.5L18 21.5C17.4477 21.5 17 21.0523 17 20.5L17 18C17 17.4477 17.4477 17 18 17ZM3.5 17L6 17C6.5523 17 7 17.4477 7 18L7 20.5C7 21.0523 6.5523 21.5 6 21.5L3.5 21.5C2.9477 21.5 2.5 21.0523 2.5 20.5L2.5 18C2.5 17.4477 2.9477 17 3.5 17ZM17 20.6603C13.906 22.4466 10.094 22.4466 7 20.6603M3.3397 17C1.5534 13.906 1.5534 10.094 3.3397 7M7 3.3397C10.0929 1.554 13.9034 1.5534 16.997 3.338M20.662 7.003C22.446 10.0955 22.446 13.9045 20.662 16.997"/>
    </svg>
  )
}
