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
      <path d="M2.5 2.5L7 2.5L7 7L2.5 7L2.5 2.5ZM17 2.5L21.5 2.5L21.5 7L17 7L17 2.5ZM17 17L21.5 17L21.5 21.5L17 21.5L17 17ZM2.5 17L7 17L7 21.5L2.5 21.5L2.5 17ZM17 20.6603C13.906 22.4466 10.094 22.4466 7 20.6603M3.3397 17C1.5534 13.906 1.5534 10.094 3.3397 7M7 3.3397C10.0929 1.554 13.9034 1.5534 16.997 3.338M20.662 7.003C22.446 10.0955 22.446 13.9045 20.662 16.997"/>
    </svg>
  )
}
