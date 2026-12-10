import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Resolution5k({ size = 24, ...props }: IconProps) {
  const k = (Number(props.strokeWidth ?? 2) || 2) / 2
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
      <path d="M5 3H19C21.2091 3 23 4.7909 23 7V17C23 19.2091 21.2091 21 19 21H5C2.7909 21 1 19.2091 1 17V7C1 4.7909 2.7909 3 5 3Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 4H19C20.6569 4 22 5.3431 22 7V17C22 18.6569 20.6569 20 19 20H5C3.3431 20 2 18.6569 2 17V7C2 5.3431 3.3431 4 5 4Z"/>
      <path d="M10.025 8L6.2 8L5.862 11.6C6.425 11.2 7.1 10.933 7.887 10.933C9.238 10.933 10.25 12 10.25 13.467C10.25 14.933 9.238 16 7.887 16C6.987 16 6.2 15.467 5.75 14.667M13.75 8L13.75 16M18.25 8L13.75 12.96M15.55 11.2L18.25 16" strokeWidth={1.5 * k}/>
    </svg>
  )
}
