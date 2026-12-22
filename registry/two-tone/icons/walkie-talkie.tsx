import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WalkieTalkie({ size = 24, ...props }: IconProps) {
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
      <path d="M15 7L9 7C8.1775 7 7.4204 7.3369 6.8787 7.8787C6.3369 8.4204 6 9.1775 6 10L6 20C6 20.8225 6.3369 21.5796 6.8787 22.1213C7.4204 22.6631 8.1775 23 9 23L15 23C15.8225 23 16.5796 22.6631 17.1213 22.1213C17.6631 21.5796 18 20.8225 18 20L18 10C18 9.1775 17.6631 8.4204 17.1213 7.8787C16.5796 7.3369 15.8225 7 15 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 8L15 8C16.1046 8 17 8.8954 17 10L17 20C17 21.1046 16.1046 22 15 22L9 22C7.8954 22 7 21.1046 7 20L7 10C7 8.8954 7.8954 8 9 8ZM9 8L9 2M15 8L15 6M7 13L17 13"/>
      <path d="M13.5 17.5C13.5 18.3285 12.8285 19 12 19C11.1716 19 10.5 18.3285 10.5 17.5C10.5 16.6716 11.1716 16 12 16C12.8285 16 13.5 16.6716 13.5 17.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
