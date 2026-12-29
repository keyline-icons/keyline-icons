import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function KeyRoundOff({ size = 24, ...props }: IconProps) {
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
      <path d="M9.0846 9.0846C9.1244 9.3388 9.1783 9.5909 9.2461 9.8397L1.5858 17.5C1.2107 17.8751 1 18.3838 1 18.9142L1 20C1 21.6569 2.3431 23 4 23L5.0858 23C5.6162 23 6.1249 22.7893 6.5 22.4142L7.4142 21.5L9 21.5C9.8284 21.5 10.5 20.8284 10.5 20L10.5 19L11.5 19C12.3284 19 13 18.3284 13 17.5L13 15.9142L14.1603 14.7539C14.4091 14.8217 14.6612 14.8756 14.9154 14.9154ZM23 8C23 4.134 19.866 1 16 1C13.3648 1 11.0697 2.4561 9.8754 4.6077C9.659 4.998 9.7272 5.4846 10.0428 5.8002L18.1998 13.9572C18.5154 14.2728 19.002 14.341 19.3923 14.1246C21.5439 12.9303 23 10.6352 23 8Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10.1847 10.1847C10.1351 10.3195 10.0567 10.4433 9.9532 10.5468L2.2929 18.2071C2.1054 18.3946 2 18.649 2 18.9142L2 20C2 21.1046 2.8954 22 4 22L5.0858 22C5.351 22 5.6054 21.8946 5.7929 21.7071L6.8536 20.6464C6.9473 20.5527 7.0745 20.5 7.2071 20.5L9 20.5C9.2761 20.5 9.5 20.2761 9.5 20L9.5 18.5C9.5 18.2239 9.7239 18 10 18L11.5 18C11.7761 18 12 17.7761 12 17.5L12 15.7071C12 15.5745 12.0527 15.4473 12.1464 15.3536L13.4532 14.0468C13.5567 13.9433 13.6805 13.8649 13.8153 13.8153M2 2L22 22"/>
    </svg>
  )
}
