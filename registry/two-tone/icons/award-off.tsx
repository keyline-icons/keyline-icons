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
      <path d="M15.9554 15.9554C14.7888 16.6202 13.4388 17 12 17C7.5817 17 4 13.4183 4 9C4 7.5612 4.3798 6.2112 5.0446 5.0446ZM12.6213 8.3787L7.8523 3.6096C7.6648 3.4221 7.5594 3.1677 7.5594 2.9025C7.5594 2.542 7.7534 2.2095 8.0672 2.032C9.2295 1.3747 10.5724 1 12 1C16.4183 1 20 4.5817 20 9C20 10.4276 19.6253 11.7705 18.968 12.9328C18.7905 13.2466 18.458 13.4406 18.0975 13.4406C17.8323 13.4406 17.5779 13.3352 17.3904 13.1477Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15.2181 15.2181C14.2546 15.7177 13.1603 16 12 16C8.134 16 5 12.866 5 9C5 7.8397 5.2823 6.7454 5.7819 5.7819M16.9268 16.9268L17.8979 19.9266C18.3406 21.1954 17.2603 22.4559 16.2597 21.838L12.5365 19.5391C12.1988 19.3305 11.8012 19.3305 11.4635 19.5391L7.7403 21.838C6.7397 22.4559 5.6594 21.1954 6.1021 19.9266L7.8213 14.6159M2 2L22 22"/>
    </svg>
  )
}
