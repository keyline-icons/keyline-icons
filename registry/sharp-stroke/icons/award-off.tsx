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
      <path d="M8.0516 3.1896L8.5594 2.9025C9.5755 2.3279 10.7494 2 12 2C15.866 2 19 5.134 19 9C19 10.2506 18.6721 11.4245 18.0975 12.4406L17.8104 12.9484M15.2181 15.2181C14.2546 15.7177 13.1603 16 12 16C8.134 16 5 12.866 5 9C5 7.8397 5.2823 6.7454 5.7819 5.7819M17.145 17.145L19 22L12 19.2077L5 22L7.8213 14.6159M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
