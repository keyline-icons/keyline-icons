import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileCs({ size = 24, ...props }: IconProps) {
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
      <path d="M9.949 16.3741C9.44 15.4917 8.4017 15.0614 7.4177 15.325C6.4337 15.5886 5.7497 16.4805 5.75 17.4991L5.75 19.9991C5.7497 21.0178 6.4337 21.9096 7.4177 22.1733C8.4017 22.4369 9.44 22.0065 9.949 21.1241M18.25 16.5321C17.913 15.7161 17.012 15.2491 16 15.2491C14.762 15.2491 13.75 16.0661 13.75 17.1161C13.75 19.5661 18.25 17.9321 18.25 20.3821C18.25 21.4321 17.238 22.2491 16 22.2491C14.988 22.2491 14.088 21.7821 13.75 20.9661" strokeWidth={1.5 * k}/>
    </svg>
  )
}
