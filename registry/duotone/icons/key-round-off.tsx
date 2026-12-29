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
      <path d="M9.0846 9.0846C9.1244 9.3388 9.1783 9.5909 9.2461 9.8397L1.5858 17.5C1.2107 17.8751 1 18.3838 1 18.9142L1 20C1 21.6569 2.3431 23 4 23L5.0858 23C5.6162 23 6.1249 22.7893 6.5 22.4142L7.4142 21.5L9 21.5C9.8284 21.5 10.5 20.8284 10.5 20L10.5 19L11.5 19C12.3284 19 13 18.3284 13 17.5L13 15.9142L14.1603 14.7539C14.4091 14.8217 14.6612 14.8756 14.9154 14.9154ZM23 8C23 4.134 19.866 1 16 1C13.3648 1 11.0697 2.4561 9.8754 4.6077C9.659 4.998 9.7272 5.4846 10.0428 5.8002L18.1998 13.9572C18.5154 14.2728 19.002 14.341 19.3923 14.1246C21.5439 12.9303 23 10.6352 23 8ZM14.2929 8.2929L16.2929 6.2929C16.4804 6.1054 16.7348 6 17 6C17.5523 6 18 6.4477 18 7C18 7.2652 17.8946 7.5196 17.7071 7.7071L15.7071 9.7071C15.5196 9.8946 15.2652 10 15 10C14.4477 10 14 9.5523 14 9C14 8.7348 14.1054 8.4804 14.2929 8.2929Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
