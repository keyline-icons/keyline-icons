import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ThumbsUpOff({ size = 24, ...props }: IconProps) {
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
      <path d="M20.1484 20.1484L19.809 21.0534C19.3699 22.2243 18.2505 23 17 23L4 23C2.3431 23 1 21.6569 1 20L1 12C1 10.3431 2.3431 9 4 9L7.2192 9L7.5754 7.5754L20.1484 20.1484ZM4 11C3.4477 11 3 11.4477 3 12L3 20C3 20.5523 3.4477 21 4 21L6 21C6.5523 21 7 20.5523 7 20L7 12C7 11.4477 6.5523 11 6 11L4 11ZM8.6511 3.2724C8.985 1.9369 10.1849 1 11.5616 1L13.2344 1C14.7474 1 16.0236 2.1266 16.2113 3.6279L16.8828 9L20 9C21.6569 9 23 10.3431 23 12C23 12.3597 22.9353 12.7165 22.809 13.0534L21.8508 15.6087C21.7314 15.9271 21.4584 16.1629 21.1261 16.2349C20.7938 16.3069 20.4477 16.2051 20.2073 15.9647L8.8243 4.5816C8.5759 4.3333 8.4761 3.9728 8.5612 3.632L8.6511 3.2724Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
