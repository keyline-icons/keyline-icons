import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Kayak({ size = 24, ...props }: IconProps) {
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
      <path d="M3.4448 5.5879C4.2565 4.0823 5.298 2.6524 6.1885 1.4157C6.3764 1.1547 6.6784 1 7 1C7.3216 1 7.6236 1.1547 7.8115 1.4157C8.702 2.6524 9.7435 4.0823 10.5552 5.5879C11.3661 7.0921 12 8.7631 12 10.5L12 13.5C12 15.2369 11.3661 16.9079 10.5552 18.4121C9.7435 19.9177 8.702 21.3476 7.8115 22.5843C7.6236 22.8453 7.3216 23 7 23C6.6784 23 6.3764 22.8453 6.1885 22.5843C5.298 21.3476 4.2565 19.9177 3.4448 18.4121C2.6339 16.9079 2 15.2369 2 13.5L2 10.5C2 8.7631 2.6339 7.0921 3.4448 5.5879ZM21.0633 14.4328C21.6238 15.3916 22 16.5649 22 18L22 19.5C22 21.4523 20.4523 23 18.5 23C16.5477 23 15 21.4523 15 19.5L15 18C15 15.0824 16.5446 13.3278 17.8598 12.2318C18.0395 12.082 18.2661 12 18.5 12C18.7339 12 18.9605 12.082 19.1402 12.2318C19.7901 12.7734 20.5086 13.484 21.0633 14.4328Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 2C8.8 4.5 11 7.5 11 10.5L11 13.5C11 16.5 8.8 19.5 7 22C5.2 19.5 3 16.5 3 13.5L3 10.5C3 7.5 5.2 4.5 7 2ZM7 10.5L7 13.5M16.5 3L20.5 3M18.5 3L18.5 13M18.5 13C19.7 14 21 15.5 21 18L21 19.5C21 20.9 19.9 22 18.5 22C17.1 22 16 20.9 16 19.5L16 18C16 15.5 17.3 14 18.5 13Z"/>
    </svg>
  )
}
