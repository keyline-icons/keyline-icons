import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TentCircus({ size = 24, ...props }: IconProps) {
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
      <path d="M22 13.4C18.3591 11.779 14.0318 10.6691 12.3525 7.2681L19.4817 4.6L12 2L12 6.4C10.6699 10.4936 5.9342 11.6484 2 13.4C2.7192 15.5503 4.7326 17 7 17C9.1482 17 11.1002 15.7507 12 13.8C12.8998 15.7507 14.8518 17 17 17C19.2674 17 21.2808 15.5503 22 13.4Z" fill="currentColor" stroke="none"/>
      <path d="M12 7.4L12 2L19.4817 4.6L12 7.4M12 6.4C13.3301 10.4936 18.0658 11.6484 22 13.4C21.2808 15.5503 19.2674 17 17 17C14.8518 17 12.8998 15.7507 12 13.8C11.1002 15.7507 9.1482 17 7 17C4.7326 17 2.7192 15.5503 2 13.4C5.9342 11.6484 10.6699 10.4936 12 6.4ZM4 16.0633L4 22L20 22L20 16.0633M9.6 16.3475C9.434 18.2446 9.167 20.1314 8.8 22M14.4 16.3475C14.566 18.2446 14.833 20.1314 15.2 22"/>
    </svg>
  )
}
