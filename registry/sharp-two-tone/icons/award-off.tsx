import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AwardOff({ size = 24, ...props }: IconProps) {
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
      <path d="M15.9554 15.9554C14.7888 16.6202 13.4388 17 12 17C7.5817 17 4 13.4183 4 9C4 7.5612 4.3798 6.2112 5.0446 5.0446ZM6.9985 2.7559C8.3683 1.6572 10.1074 1 12 1C16.4183 1 20 4.5817 20 9C20 10.8926 19.3428 12.6317 18.2441 14.0015Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15.2181 15.2181C14.2546 15.7177 13.1603 16 12 16C8.134 16 5 12.866 5 9C5 7.8397 5.2823 6.7454 5.7819 5.7819M17.145 17.145L19 22L12 19.2077L5 22L7.8213 14.6159M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
