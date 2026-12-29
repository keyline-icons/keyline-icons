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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5.0448 5.0448C4.4199 5.4008 3.8477 5.8385 3.3431 6.3431C1.8965 7.7898 1 9.7911 1 12C1 16.4183 4.5817 20 9 20C11.9795 20 14.5786 18.3712 15.9554 15.9554ZM16.1696 12.5126L22.3846 9.9231C22.7573 9.7678 23 9.4037 23 9L23 5C23 4.4477 22.5523 4 22 4L9 4C8.576 4 8.1597 4.033 7.7535 4.0966L16.9035 13.2466Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11.4362 11.4362C11.4779 11.6174 11.5 11.8061 11.5 12C11.5 13.3807 10.3807 14.5 9 14.5C7.6193 14.5 6.5 13.3807 6.5 12C6.5 10.6193 7.6193 9.5 9 9.5C9.1939 9.5 9.3826 9.5221 9.5638 9.5638M15.2181 15.2181C14.0529 17.4649 11.7057 19 9 19C5.134 19 2 15.866 2 12C2 9.2943 3.5351 6.9471 5.7819 5.7819M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
