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
      <path d="M17 20.6603C13.906 22.4466 10.094 22.4466 7 20.6603M3.3397 17C1.5534 13.906 1.5534 10.094 3.3397 7M7 3.3397C10.0929 1.554 13.9034 1.5534 16.997 3.338M20.662 7.003C22.446 10.0955 22.446 13.9045 20.662 16.997" strokeOpacity="0.4"/>
      <path d="M3.5 1.5L6 1.5C7.1046 1.5 8 2.3954 8 3.5L8 6C8 7.1046 7.1046 8 6 8L3.5 8C2.3954 8 1.5 7.1046 1.5 6L1.5 3.5C1.5 2.3954 2.3954 1.5 3.5 1.5ZM18 1.5L20.5 1.5C21.6046 1.5 22.5 2.3954 22.5 3.5L22.5 6C22.5 7.1046 21.6046 8 20.5 8L18 8C16.8954 8 16 7.1046 16 6L16 3.5C16 2.3954 16.8954 1.5 18 1.5ZM18 16L20.5 16C21.6046 16 22.5 16.8954 22.5 18L22.5 20.5C22.5 21.6046 21.6046 22.5 20.5 22.5L18 22.5C16.8954 22.5 16 21.6046 16 20.5L16 18C16 16.8954 16.8954 16 18 16ZM3.5 16L6 16C7.1046 16 8 16.8954 8 18L8 20.5C8 21.6046 7.1046 22.5 6 22.5L3.5 22.5C2.3954 22.5 1.5 21.6046 1.5 20.5L1.5 18C1.5 16.8954 2.3954 16 3.5 16Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
