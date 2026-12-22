import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Bucket({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2C16.9706 2 21 3.3431 21 5C21 6.6569 16.9706 8 12 8C7.0294 8 3 6.6569 3 5C3 3.3431 7.0294 2 12 2ZM3 5L4.8616 19.385C5.0551 20.8806 6.3288 22 7.8368 22L16.1632 22C17.6712 22 18.9449 20.8806 19.1384 19.385L21 5M2 9C3.581 11.5301 5.7637 13.5891 8.0352 15.5229C8.397 15.8309 8.8566 16 9.3317 16L14.6683 16C15.1434 16 15.603 15.8309 15.9647 15.5229C18.2363 13.5891 20.419 11.5301 22 9"/>
    </svg>
  )
}
