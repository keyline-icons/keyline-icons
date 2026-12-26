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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8.5594 2.9025C9.5755 2.3279 10.7494 2 12 2C15.866 2 19 5.134 19 9C19 10.2506 18.6721 11.4245 18.0975 12.4406M15.2181 15.2181C14.2546 15.7177 13.1603 16 12 16C8.134 16 5 12.866 5 9C5 7.8397 5.2823 6.7454 5.7819 5.7819M16.9268 16.9268L17.8979 19.9266C18.3406 21.1954 17.2603 22.4559 16.2597 21.838L12.5365 19.5391C12.1988 19.3305 11.8012 19.3305 11.4635 19.5391L7.7403 21.838C6.7397 22.4559 5.6594 21.1954 6.1021 19.9266L7.8213 14.6159M2 2L22 22"/>
    </svg>
  )
}
