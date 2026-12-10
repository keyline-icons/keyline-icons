import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ResolutionSd({ size = 24, ...props }: IconProps) {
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
      <path d="M10.25 9.467C9.913 8.533 9.012 8 8 8C6.763 8 5.75 8.933 5.75 10.133C5.75 12.933 10.25 11.067 10.25 13.867C10.25 15.067 9.238 16 8 16C6.987 16 6.088 15.467 5.75 14.533M13.75 8L16 8C17.2426 8 18.25 9.0074 18.25 10.25L18.25 13.75C18.25 14.9926 17.2426 16 16 16L13.75 16Z" strokeWidth={1.5 * k}/>
    </svg>
  )
}
