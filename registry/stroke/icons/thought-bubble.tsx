import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ThoughtBubble({ size = 24, ...props }: IconProps) {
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
      <path d="M8.5577 14.0754C7.3935 15.0436 5.7824 15.2715 4.3954 14.664C3.0084 14.0566 2.0833 12.7181 2.0053 11.2059C1.9274 9.6937 2.7099 8.2672 4.0272 7.5204C3.797 5.3208 5.0392 3.2312 7.0816 2.3827C9.1239 1.5341 11.4811 2.1281 12.8774 3.8432C14.2537 2.8562 16.0676 2.7255 17.5712 3.505C19.0748 4.2845 20.0133 5.8422 19.9999 7.5358C21.8999 8.6327 22.5618 11.0553 21.4835 12.9659C20.4053 14.8766 17.9893 15.5621 16.0682 14.5026C15.0588 15.5309 13.6547 16.0738 12.2161 15.9919C10.7774 15.9101 9.444 15.2116 8.5577 14.0754Z"/>
      <path d="M7.5 19C8.3284 19 9 19.6716 9 20.5C9 21.3284 8.3284 22 7.5 22C6.6716 22 6 21.3284 6 20.5C6 19.6716 6.6716 19 7.5 19ZM3 21C3.5523 21 4 21.4477 4 22C4 22.5523 3.5523 23 3 23C2.4477 23 2 22.5523 2 22C2 21.4477 2.4477 21 3 21Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
