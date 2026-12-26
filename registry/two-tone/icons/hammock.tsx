import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Hammock({ size = 24, ...props }: IconProps) {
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
      <path d="M4.2813 18.2723C2.2811 16.5722 1 14.1813 1 11.5C1 10.9477 1.4477 10.5 2 10.5L10 10.5C10.4589 10.5 10.8589 10.8123 10.9701 11.2575C11.2371 12.3253 11.6839 13.131 12.2638 13.6633C12.8277 14.181 13.5807 14.5 14.6 14.5L20.8233 14.5C21.3756 14.5 21.8233 14.9477 21.8233 15.5C21.8233 15.688 21.7703 15.8722 21.6704 16.0315C19.7232 19.1349 15.9844 20.9999 12 21C9.0115 21 6.2794 19.9707 4.2813 18.2723Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4.8 4L5.5 6M19.2 4L18.5 6M2 11.5C2 16.1944 6.4772 20 12 20C17.5228 20 22 16.1944 22 11.5M2 11.5L5.5 6L10 11.5M2 11.5L10 11.5C10.6 13.9 12.1 15.5 14.6 15.5L20.82 15.5M22 11.5L18.5 6L14.5 10.68C14.4252 10.7698 14.3842 10.8831 14.3842 11C14.3842 11.2745 14.6055 11.4977 14.88 11.5L22 11.5"/>
    </svg>
  )
}
