import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BriefcaseOff({ size = 24, ...props }: IconProps) {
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
      <path d="M9.3418 3.685C9.8604 3.257 10.5252 3 11.25 3L12.75 3C14.4069 3 15.75 4.3431 15.75 6L15.75 6.5M2 10.5C4.0312 11.6425 8.1252 12.2049 12.1871 12.1871M17.4665 11.8096C19.3378 11.5292 20.9464 11.0926 22 10.5M20.5619 20.5619C20.1069 20.8398 19.5722 21 19 21L5 21C3.3431 21 2 19.6569 2 18L2 9.5C2 7.8431 3.3431 6.5 5 6.5L6.5 6.5M12.1569 6.5L19 6.5C20.6569 6.5 22 7.8431 22 9.5L22 16.3431M9.5 12.1132L9.5 13.5C9.5 14.6046 10.3954 15.5 11.5 15.5L12.5 15.5C13.3111 15.5 14.0094 15.0172 14.3233 14.3233M2 2L22 22"/>
    </svg>
  )
}
