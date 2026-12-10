import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MailForward({ size = 24, ...props }: IconProps) {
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
      <path d="M11 20H5C3.34315 20 2 18.6569 2 17V7C2 5.34315 3.34315 4 5 4H19C20.6569 4 22 5.34315 22 7V10M2 7L11.2929 11C11.7154 11.2817 12.2846 11.2817 12.7071 11L22 7" strokeOpacity="0.4"/>
      <path d="M19 13L22 16L19 19M22 16L17 16C15.8954 16 15 16.8954 15 18L15 20"/>
      <path d="M19 3C21.2092 3 23 4.7909 23 7C23 7.3995 22.7624 7.761 22.3955 7.9189L13.1611 11.8926C12.4492 12.3149 11.5497 12.3152 10.8379 11.8926L1.6045 7.9189C1.2376 7.761 1 7.3995 1 7C1 4.7909 2.7909 3 5 3L19 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
