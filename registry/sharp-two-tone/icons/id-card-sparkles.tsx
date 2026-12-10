import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function IdCardSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M11 12C11 13.105 10.105 14 9 14C7.895 14 7 13.105 7 12C7 10.895 7.895 10 9 10C10.105 10 11 10.895 11 12ZM5 22C5 19.791 6.791 18 9 18C11.209 18 13 19.791 13 22Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M22 11V22H2V6H13M5 22C5 19.791 6.791 18 9 18C11.209 18 13 19.791 13 22M11 12C11 13.105 10.105 14 9 14C7.895 14 7 13.105 7 12C7 10.895 7.895 10 9 10C10.105 10 11 10.895 11 12Z"/>
      <path d="M19.549 1.374L20.42 3.58L22.626 4.451C22.852 4.54 23 4.758 23 5C23 5.242 22.852 5.46 22.626 5.549L20.42 6.42L19.549 8.626C19.46 8.852 19.242 9 19 9C18.758 9 18.54 8.852 18.451 8.626L17.58 6.42L15.374 5.549C15.148 5.46 15 5.242 15 5C15 4.758 15.148 4.54 15.374 4.451L17.58 3.58L18.451 1.374C18.54 1.148 18.758 1 19 1C19.242 1 19.46 1.148 19.549 1.374Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M16.843 12.234L17.387 13.613L18.766 14.157C18.907 14.212 19 14.349 19 14.5C19 14.651 18.907 14.788 18.766 14.843L17.387 15.387L16.843 16.766C16.788 16.907 16.651 17 16.5 17C16.349 17 16.212 16.907 16.157 16.766L15.613 15.387L14.234 14.843C14.093 14.788 14 14.651 14 14.5C14 14.349 14.093 14.212 14.234 14.157L15.613 13.613L16.157 12.234C16.212 12.093 16.349 12 16.5 12C16.651 12 16.788 12.093 16.843 12.234Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
