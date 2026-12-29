import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WhistleOff({ size = 24, ...props }: IconProps) {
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
      <path d="M5.7819 5.7819C3.5351 6.9471 2 9.2943 2 12C2 15.866 5.134 19 9 19C11.7057 19 14.0529 17.4649 15.2181 15.2181M16.8166 11.1597L21.3846 9.2564C21.7573 9.1011 22 8.737 22 8.3333L22 6C22 5.4477 21.5523 5 21 5L15 5M10.6569 5L15 5M15 5L15 7M11.4362 11.4362C11.4779 11.6174 11.5 11.8061 11.5 12C11.5 13.3807 10.3807 14.5 9 14.5C7.6193 14.5 6.5 13.3807 6.5 12C6.5 10.6193 7.6193 9.5 9 9.5C9.1939 9.5 9.3826 9.5221 9.5638 9.5638M2 2L22 22"/>
    </svg>
  )
}
