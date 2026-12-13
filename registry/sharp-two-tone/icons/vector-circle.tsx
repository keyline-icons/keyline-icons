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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2.5 1.5L7 1.5C7.5523 1.5 8 1.9477 8 2.5L8 7C8 7.5523 7.5523 8 7 8L2.5 8C1.9477 8 1.5 7.5523 1.5 7L1.5 2.5C1.5 1.9477 1.9477 1.5 2.5 1.5ZM17 1.5L21.5 1.5C22.0523 1.5 22.5 1.9477 22.5 2.5L22.5 7C22.5 7.5523 22.0523 8 21.5 8L17 8C16.4477 8 16 7.5523 16 7L16 2.5C16 1.9477 16.4477 1.5 17 1.5ZM17 16L21.5 16C22.0523 16 22.5 16.4477 22.5 17L22.5 21.5C22.5 22.0523 22.0523 22.5 21.5 22.5L17 22.5C16.4477 22.5 16 22.0523 16 21.5L16 17C16 16.4477 16.4477 16 17 16ZM2.5 16L7 16C7.5523 16 8 16.4477 8 17L8 21.5C8 22.0523 7.5523 22.5 7 22.5L2.5 22.5C1.9477 22.5 1.5 22.0523 1.5 21.5L1.5 17C1.5 16.4477 1.9477 16 2.5 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2.5 2.5L7 2.5L7 7L2.5 7L2.5 2.5ZM17 2.5L21.5 2.5L21.5 7L17 7L17 2.5ZM17 17L21.5 17L21.5 21.5L17 21.5L17 17ZM2.5 17L7 17L7 21.5L2.5 21.5L2.5 17ZM17 20.6603C13.906 22.4466 10.094 22.4466 7 20.6603M3.3397 17C1.5534 13.906 1.5534 10.094 3.3397 7M7 3.3397C10.0929 1.554 13.9034 1.5534 16.997 3.338M20.662 7.003C22.446 10.0955 22.446 13.9045 20.662 16.997"/>
    </svg>
  )
}
