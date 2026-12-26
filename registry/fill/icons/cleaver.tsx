import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Cleaver({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M7.373 10.0321L13.1982 2.7506C13.5779 2.276 14.1526 2 14.76 2C15.2138 2 15.6546 2.1543 16.0096 2.4384L22.2494 7.4301C22.7238 7.8097 23 8.3843 23 8.9919C23 9.1708 22.976 9.349 22.9286 9.5216C21.7652 13.7573 18.6019 17.7111 14.7251 19.776C14.4357 19.9302 14.1127 20.0108 13.7849 20.0108C13.3307 20.0108 12.89 19.8562 12.5353 19.5723L9.4191 17.0794L6.2332 21.0618C5.7586 21.6548 5.0403 22 4.281 22C3.7132 22 3.1625 21.8068 2.7192 21.4522L1.9383 20.8275C1.3453 20.3532 1 19.6348 1 18.8753C1 18.3074 1.1934 17.7568 1.5477 17.3138ZM16.2285 8.2167C16.2285 7.6644 15.7808 7.2167 15.2285 7.2167C14.6763 7.2167 14.2285 7.6644 14.2285 8.2167C14.2285 8.769 14.6763 9.2167 15.2285 9.2167C15.7808 9.2167 16.2285 8.769 16.2285 8.2167Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
