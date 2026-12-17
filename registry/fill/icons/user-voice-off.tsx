import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UserVoiceOff({ size = 24, ...props }: IconProps) {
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
      <path d="M16.5648 16.5648C16.8462 17.3232 17 18.1436 17 19L17 20C17 21.105 16.105 22 15 22L3 22C1.895 22 1 21.105 1 20L1 19C1 15.134 4.134 12 8 12L10 12C10.8564 12 11.6768 12.1538 12.4352 12.4352ZM6.8617 2.619C7.4802 2.227 8.2136 2 9 2C11.209 2 13 3.791 13 6C13 6.7864 12.773 7.5198 12.381 8.1383Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M17.485 3C17.826 3.964 18 4.978 18 6C18 7.022 17.826 8.036 17.485 9M21.649 3C21.882 3.983 22 4.99 22 6C22 8.282 21.399 10.524 20.258 12.5M2 2L22 22"/>
    </svg>
  )
}
