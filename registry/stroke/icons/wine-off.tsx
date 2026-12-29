import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WineOff({ size = 24, ...props }: IconProps) {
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
      <path d="M6.4597 6.4597L5.2764 9.76C4.5863 11.68 5.219 13.84 6.8345 15.07C7.6282 15.67 8.5935 16 9.5857 16L14.4144 16C14.8826 16 15.3448 15.9265 15.7858 15.7858M18.6885 13.0316C19.0812 12.005 19.1133 10.8442 18.7236 9.76L16.4146 3.32C16.1313 2.53 15.391 2 14.5619 2L9.438 2C8.9529 2 8.498 2.1816 8.1474 2.4905M12 16L12 22M12 22L9.0429 22M12 22L14.9571 22M2 2L22 22"/>
    </svg>
  )
}
