import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PersonHiking({ size = 24, ...props }: IconProps) {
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
      <path d="M12 7H8C6.3431 7 5 8.3431 5 10V12C5 13.6569 6.3431 15 8 15H11L12 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11 14L8 14C6.8954 14 6 13.1046 6 12L6 10C6 8.8954 6.8954 8 8 8L12 8L14.2062 11.53C14.389 11.8224 14.7095 12 15.0542 12L18 12M12 8L11 14L12.9249 17.3686C12.9747 17.4557 13.0111 17.5498 13.0328 17.6478L14 22M18 9L18 22M8.6 18L8.0122 18.9796C8.0041 18.9932 7.9956 19.0066 7.9868 19.0198L6 22" fill="none"/>
      <path d="M15 3C15 4.1046 14.1046 5 13 5C11.8954 5 11 4.1046 11 3C11 1.8954 11.8954 1 13 1C14.1046 1 15 1.8954 15 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
