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
      <path d="M21.2841 21.2841C20.6365 21.7354 19.8492 22 19 22L5 22C2.7909 22 1 20.2091 1 18L1 9.5C1 7.2909 2.7909 5.5 5 5.5L5.5 5.5L7.5 7.5L5 7.5C3.8954 7.5 3 8.3954 3 9.5L3 9.5521C3 9.7499 3.1166 9.9291 3.3003 10.0027C5.1039 10.6987 8.033 11.1172 11.1794 11.1794L13.5 13.5C13.5 14.0523 13.0523 14.5 12.5 14.5L11.5 14.5C10.9477 14.5 10.5 14.0523 10.5 13.5L10.5 13.1616C9.8284 13.1384 9.1583 13.0992 8.5 13.0435L8.5 13.5C8.5 15.1569 9.8431 16.5 11.5 16.5L12.5 16.5C13.5847 16.5 14.535 15.9244 15.0619 15.0619ZM21.2929 17.0502L16.7594 12.5167C16.5784 12.3357 16.4665 12.0857 16.4665 11.8096C16.4665 11.3244 16.8122 10.9198 17.2707 10.8288C18.6194 10.6303 19.8009 10.3536 20.7025 10.0092C20.8834 9.9291 21 9.7499 21 9.5521L21 9.5C21 8.3954 20.1046 7.5 19 7.5L12.1569 7.5C11.6046 7.5 11.1569 7.0523 11.1569 6.5C11.1569 5.9477 11.6046 5.5 12.1569 5.5L19 5.5C21.2091 5.5 23 7.2909 23 9.5L23 16.3431C23 16.8954 22.5523 17.3431 22 17.3431C21.7239 17.3431 21.4739 17.2312 21.2929 17.0502Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M9.3418 3.685C9.8604 3.257 10.5252 3 11.25 3L12.75 3C14.4069 3 15.75 4.3431 15.75 6L15.75 6.5M2 2L22 22"/>
    </svg>
  )
}
