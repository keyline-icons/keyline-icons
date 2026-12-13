import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CursorRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M2.0241 2.6479L5.7685 14.4151C5.9057 14.8464 6.5024 14.8851 6.6945 14.4753L9.1641 9.2066C9.2167 9.0945 9.3093 9.0059 9.4239 8.9584L14.4475 6.873C14.8726 6.6965 14.8506 6.0886 14.4139 5.9431L2.6567 2.0264C2.2704 1.8977 1.9009 2.2607 2.0241 2.6479ZM18 13C20.7614 13 23 15.2386 23 18C23 20.7614 20.7614 23 18 23C15.2386 23 13 20.7614 13 18C13 15.2386 15.2386 13 18 13Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2.0241 2.6479L5.7685 14.4151C5.9057 14.8464 6.5024 14.8851 6.6945 14.4753L9.1641 9.2066C9.2167 9.0945 9.3093 9.0059 9.4239 8.9584L14.4475 6.873C14.8726 6.6965 14.8506 6.0886 14.4139 5.9431L2.6567 2.0264C2.2704 1.8977 1.9009 2.2607 2.0241 2.6479ZM18 14C20.2091 14 22 15.7909 22 18C22 20.2091 20.2091 22 18 22C15.7909 22 14 20.2091 14 18C14 15.7909 15.7909 14 18 14Z"/>
      <path d="M18 17C18.5523 17 19 17.4477 19 18C19 18.5523 18.5523 19 18 19C17.4477 19 17 18.5523 17 18C17 17.4477 17.4477 17 18 17Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
