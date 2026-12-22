import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FireHydrant({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L12 5M7 10C7 7.2386 9.2386 5 12 5C14.7614 5 17 7.2386 17 10M5 10L19 10M7 10L7 22M17 10L17 22M4 22L20 22M7 15.5L3 15.5M3 14L3 17M17 15.5L21 15.5M21 14L21 17"/>
      <path d="M13.5 15.5C13.5 16.3285 12.8285 17 12 17C11.1716 17 10.5 16.3285 10.5 15.5C10.5 14.6716 11.1716 14 12 14C12.8285 14 13.5 14.6716 13.5 15.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
