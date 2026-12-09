import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ContextMenu({ size = 24, ...props }: IconProps) {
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
      <path d="M5.3636 10.7825L3.0152 3.4061C2.9379 3.1634 3.1688 2.9356 3.4104 3.0161L10.7865 5.4719C11.0599 5.5629 11.0736 5.9444 10.8075 6.0548L7.6567 7.362C7.5847 7.3919 7.5265 7.4475 7.4934 7.518L5.9447 10.8204C5.8239 11.0779 5.4499 11.0535 5.3636 10.7825Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5.3636 10.7825L3.0152 3.4061C2.9379 3.1634 3.1688 2.9356 3.4104 3.0161L10.7865 5.4719C11.0599 5.5629 11.0736 5.9444 10.8075 6.0548L7.6567 7.362C7.5847 7.3919 7.5265 7.4475 7.4934 7.518L5.9447 10.8204C5.8239 11.0779 5.4499 11.0535 5.3636 10.7825ZM15 7H18C19.6569 7 21 8.3431 21 10V18C21 19.6569 19.6569 21 18 21H10C8.3431 21 7 19.6569 7 18V15M11 12L17 12M11 16L17 16"/>
    </svg>
  )
}
