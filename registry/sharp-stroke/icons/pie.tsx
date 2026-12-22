import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Pie({ size = 24, ...props }: IconProps) {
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
      <path d="M12 9.7C14.9302 9.7 17.9046 10.081 19.5043 12.7978C20.4663 12.9922 22 13.3598 22 14.6C22 16.2693 20.4847 17.5 18.75 17.5C17.545 17.5 17.0739 16.7857 16.5 15.9838C15.9261 16.7857 15.455 17.5 14.25 17.5C13.045 17.5 12.5739 16.7857 12 15.9838C11.4261 16.7857 10.955 17.5 9.75 17.5C8.545 17.5 8.0739 16.7857 7.5 15.9838C6.9261 16.7857 6.455 17.5 5.25 17.5C3.5153 17.5 2 16.2693 2 14.6C2 13.3598 3.5337 12.9923 4.4957 12.7979C6.0954 10.081 9.0697 9.7 12 9.7ZM3.7607 17.179L5 22L19 22L20.2393 17.179M8 6.7L8 5.7C8 4.987 8.506 4.3975 9 3.85C9.494 3.3025 10 2.713 10 2L10 1M14 6.7L14 5.7C14 4.987 14.506 4.3975 15 3.85C15.494 3.3025 16 2.713 16 2L16 1"/>
    </svg>
  )
}
