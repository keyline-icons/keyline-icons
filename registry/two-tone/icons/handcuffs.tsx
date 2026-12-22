import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Handcuffs({ size = 24, ...props }: IconProps) {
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
      <path d="M12 17.5C12 20.5377 9.5377 23 6.5 23C3.4624 23 1 20.5377 1 17.5C1 14.4624 3.4624 12 6.5 12C9.5377 12 12 14.4624 12 17.5ZM23 6.5C23 9.5377 20.5377 12 17.5 12C14.4624 12 12 9.5377 12 6.5C12 3.4624 14.4624 1 17.5 1C20.5377 1 23 3.4624 23 6.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11 17.5C11 19.9854 8.9854 22 6.5 22C4.0146 22 2 19.9854 2 17.5C2 15.0147 4.0146 13 6.5 13C8.9854 13 11 15.0147 11 17.5ZM22 6.5C22 8.9854 19.9854 11 17.5 11C15.0147 11 13 8.9854 13 6.5C13 4.0146 15.0147 2 17.5 2C19.9854 2 22 4.0146 22 6.5ZM3.4 13L8.6 13M13 3.4L13 8.6"/>
      <path d="M4.75 8.75C4.75 9.4404 4.1904 10 3.5 10C2.8096 10 2.25 9.4404 2.25 8.75C2.25 8.0596 2.8096 7.5 3.5 7.5C4.1904 7.5 4.75 8.0596 4.75 8.75ZM10 3.5C10 4.1904 9.4404 4.75 8.75 4.75C8.0596 4.75 7.5 4.1904 7.5 3.5C7.5 2.8096 8.0596 2.25 8.75 2.25C9.4404 2.25 10 2.8096 10 3.5ZM5.58 4.33C5.58 5.0204 5.0204 5.58 4.33 5.58C3.6396 5.58 3.08 5.0204 3.08 4.33C3.08 3.6396 3.6396 3.08 4.33 3.08C5.0204 3.08 5.58 3.6396 5.58 4.33Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
