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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 6.58L2 2.0012C2 1.4489 2.4477 1.0012 3 1.0012C3.0402 1.0012 3.0803 1.0036 3.1202 1.0084L9.1202 1.7346C9.1288 1.7357 9.1375 1.7369 9.1461 1.7381L15.1461 2.6244L21.1461 3.5107C21.6367 3.5832 22 4.0042 22 4.5L22 8.5C22 8.9958 21.6367 9.4168 21.1461 9.4893L15.1461 10.3756L9.1461 11.2619L3.1461 12.1481C3.0977 12.1552 3.0489 12.1588 3 12.1588C2.4477 12.1588 2 11.7111 2 11.1588Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 23L3 11.1588L3 2.0012L9 2.7274L15 3.6137L21 4.5L21 8.5L15 9.3863L9 10.2726L3 11.1588M9 2.7274L9 10.2726M15 3.6137L15 9.3863"/>
    </svg>
  )
}
