import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Windsock({ size = 24, ...props }: IconProps) {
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
      <path d="M2 7.0793L2 2.9997C2 1.7788 3.0844 0.8426 4.2924 1.0213L9.1461 1.7381L15.1461 2.6244L20.2922 3.3846C21.2734 3.5294 22 4.3715 22 5.3631L22 7.6369C22 8.6285 21.2734 9.4706 20.2921 9.6154L15.1461 10.3756L9.1461 11.2619L3.1461 12.1481C3.0977 12.1552 3.0489 12.1588 3 12.1588C2.4477 12.1588 2 11.7111 2 11.1588Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 22L3 11.1588L3 2.9997C3 2.3892 3.5422 1.9212 4.1461 2.0105L9 2.7274L15 3.6137L20.1461 4.3739C20.6367 4.4463 21 4.8673 21 5.3631L21 7.6369C21 8.1327 20.6367 8.5537 20.1461 8.6261L15 9.3863L9 10.2726L3 11.1588M9 2.7274L9 10.2726M15 3.6137L15 9.3863"/>
    </svg>
  )
}
