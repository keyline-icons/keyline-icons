import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VideoOff({ size = 24, ...props }: IconProps) {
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
      <path d="M17.5155 17.6355C16.9803 18.457 16.0536 19 15 19L4 19C2.3431 19 1 17.6569 1 16L1 8C1 6.3431 2.3431 5 4 5L4.88 5ZM20.7382 16.4956L10.9498 6.7071C10.7688 6.5262 10.6569 6.2762 10.6569 6C10.6569 5.4477 11.1046 5 11.6569 5L15 5C16.6569 5 18 6.3431 18 8L18 8.3818L20.1055 7.3291C21.435 6.6646 22.9996 7.6318 23 9.1182L23 14.8828C22.9997 15.714 22.5103 16.3826 21.8463 16.6943C21.7217 16.7501 21.5834 16.7812 21.4379 16.7812C21.1655 16.7812 20.9186 16.6723 20.7382 16.4956Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
