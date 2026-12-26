import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxStage({ size = 24, ...props }: IconProps) {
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
      <path d="M4.5 5.573L12 9.323L19.5 5.573L19.5 12.9659C19.5 13.5341 19.179 14.0535 18.6708 14.3076L12.6708 17.3076C12.2485 17.5187 11.7515 17.5187 11.3292 17.3076L5.3292 14.3076C4.821 14.0535 4.5 13.5341 4.5 12.9659Z" fill="currentColor" stroke="none"/>
      <path d="M11.3292 2.1584C11.7515 1.9473 12.2485 1.9473 12.6708 2.1584L18.6708 5.1584C19.179 5.4125 19.5 5.9319 19.5 6.5001L19.5 12.9659C19.5 13.5341 19.179 14.0535 18.6708 14.3076L12.6708 17.3076C12.2485 17.5187 11.7515 17.5187 11.3292 17.3076L5.3292 14.3076C4.821 14.0535 4.5 13.5341 4.5 12.9659L4.5 6.5001C4.5 5.9319 4.821 5.4125 5.3292 5.1584ZM5 5.823L12 9.323L19 5.823M12 9.323L12 17.466M2 17.118L11.5528 21.8944C11.8343 22.0352 12.1657 22.0352 12.4472 21.8944L22 17.118"/>
    </svg>
  )
}
