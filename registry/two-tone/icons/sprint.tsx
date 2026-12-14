import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Sprint({ size = 24, ...props }: IconProps) {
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
      <path d="M4 21L7.3391 18.6149C7.4425 18.5411 7.5139 18.4307 7.5388 18.3061L8 16" fill="none" strokeOpacity="0.4"/>
      <path d="M20 12.5L17.5122 13.3293C17.2359 13.4214 16.9397 13.2587 16.869 12.9762L16.0795 9.818C16.0312 9.6249 15.873 9.4788 15.6766 9.4461L10.2538 8.5423C10.0945 8.5158 9.9322 8.5678 9.8181 8.6819L7 11.5M12 20L14.6734 16.4355C14.8491 16.2012 14.7867 15.8667 14.5384 15.7115L11.5664 13.854C11.2834 13.6771 11.2498 13.278 11.4992 13.0563L15.5 9.5" fill="none"/>
      <path d="M20 4C20 5.1046 19.1046 6 18 6C16.8954 6 16 5.1046 16 4C16 2.8954 16.8954 2 18 2C19.1046 2 20 2.8954 20 4Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
