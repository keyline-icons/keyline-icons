import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SyringeOff({ size = 24, ...props }: IconProps) {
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
      <path d="M14.8285 14.8284L9.3934 20.2635C9.2059 20.451 8.9515 20.5564 8.6863 20.5564C8.4211 20.5564 8.1667 20.451 7.9792 20.2635L3.7365 16.0208C3.549 15.8333 3.4436 15.5789 3.4436 15.3137C3.4436 15.0485 3.549 14.7941 3.7365 14.6066L9.1716 9.1716ZM11 7.3431L12.5147 5.8284L11.5147 4.8284L12.9289 3.4142L16.0502 6.5355L17.4645 5.1213L15.7574 3.4142L17.1716 2L22 6.8284L20.5858 8.2426L18.8787 6.5355L17.4645 7.9498L20.5858 11.0711L19.1716 12.4853L18.1716 11.4853L16.6569 13Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9.8786 9.8787L4.4436 15.3137L8.6863 19.5564L14.1214 14.1214M6.565 17.435L2.7071 21.2929M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
