import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileOtf({ size = 24, ...props }: IconProps) {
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
      <path d="M4.6666 15.25C5.7252 15.25 6.5833 16.1081 6.5833 17.1667L6.5833 20.3333C6.5833 21.3919 5.7252 22.25 4.6666 22.25C3.6081 22.25 2.75 21.3919 2.75 20.3333L2.75 17.1667C2.75 16.1081 3.6081 15.25 4.6666 15.25ZM10.0829 15.25L13.9161 15.25M11.9995 15.25L11.9995 22.25M21.25 15.25L17.4167 15.25L17.4167 22.25M17.4167 18.75L20.4837 18.75" strokeWidth={1.5 * k}/>
    </svg>
  )
}
