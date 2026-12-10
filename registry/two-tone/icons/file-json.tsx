import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileJson({ size = 24, ...props }: IconProps) {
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
      <path d="M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20"/>
      <path d="M8 15.25C7 15.25 6.5 15.75 6.5 16.5L6.5 17.75C6.5 18.3 5.75 18.75 4.75 18.75C5.75 18.75 6.5 19.2 6.5 19.75L6.5 21C6.5 21.75 7 22.25 8 22.25M16 15.25C17 15.25 17.5 15.75 17.5 16.5L17.5 17.75C17.5 18.3 18.25 18.75 19.25 18.75C18.25 18.75 17.5 19.2 17.5 19.75L17.5 21C17.5 21.75 17 22.25 16 22.25" strokeWidth={1.5 * k}/>
    </svg>
  )
}
