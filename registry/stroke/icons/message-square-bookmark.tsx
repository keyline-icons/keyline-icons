import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageSquareBookmark({ size = 24, ...props }: IconProps) {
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
      <path d="M20.4388 15.7475C19.8944 16.506 19.0049 17 18 17L7 17L3 21L3 6C3 4.3431 4.3431 3 6 3L10 3M14 4.3119C14 3.5877 14.5877 3 15.3128 3L19.6872 3C20.4123 3 21 3.5877 21 4.3119L21 11.311C21 11.6573 20.6166 11.8662 20.3255 11.679L17.8544 10.3716C17.6383 10.2324 17.3617 10.2324 17.1456 10.3716L14.6745 11.679C14.3834 11.8662 14 11.6573 14 11.311L14 4.3119Z"/>
    </svg>
  )
}
