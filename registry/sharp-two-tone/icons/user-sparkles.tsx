import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UserSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M9 4C10.657 4 12 5.343 12 7C12 8.657 10.657 10 9 10C7.343 10 6 8.657 6 7C6 5.343 7.343 4 9 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M16 20V22H2V20C2 16.686 4.686 14 8 14H10C10.701 14 11.374 14.12 12 14.341L12.667 14.577M9 4C10.657 4 12 5.343 12 7C12 8.657 10.657 10 9 10C7.343 10 6 8.657 6 7C6 5.343 7.343 4 9 4Z"/>
      <path d="M19.549 11.374L20.42 13.58L22.626 14.451C22.852 14.54 23 14.758 23 15C23 15.242 22.852 15.46 22.626 15.549L20.42 16.42L19.549 18.626C19.46 18.852 19.242 19 19 19C18.758 19 18.54 18.852 18.451 18.626L17.58 16.42L15.374 15.549C15.148 15.46 15 15.242 15 15C15 14.758 15.148 14.54 15.374 14.451L17.58 13.58L18.451 11.374C18.54 11.148 18.758 11 19 11C19.242 11 19.46 11.148 19.549 11.374Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M20.843 1.234L21.387 2.613L22.766 3.157C22.907 3.212 23 3.349 23 3.5C23 3.651 22.907 3.788 22.766 3.843L21.387 4.387L20.843 5.766C20.788 5.907 20.651 6 20.5 6C20.349 6 20.212 5.907 20.157 5.766L19.613 4.387L18.234 3.843C18.093 3.788 18 3.651 18 3.5C18 3.349 18.093 3.212 18.234 3.157L19.613 2.613L20.157 1.234C20.212 1.093 20.349 1 20.5 1C20.651 1 20.788 1.093 20.843 1.234Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
