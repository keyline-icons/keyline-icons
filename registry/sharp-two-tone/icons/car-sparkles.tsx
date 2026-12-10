import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CarSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M13 7C13.287 7 13.56 7.124 13.75 7.339L18.571 12.803L22.316 14.052C22.725 14.188 23 14.57 23 15V20C23 20.552 22.552 21 22 21H2C1.448 21 1 20.552 1 20V16C1 15.893 1.018 15.786 1.052 15.684L3.718 7.684C3.854 7.275 4.237 7 4.667 7H13ZM11 1C11.121 1 11.23 1.074 11.275 1.187L11.71 2.29L12.813 2.725C12.926 2.77 13 2.879 13 3C13 3.121 12.926 3.23 12.813 3.275L11.71 3.71L11.275 4.813C11.23 4.926 11.121 5 11 5C10.879 5 10.77 4.926 10.725 4.813L10.29 3.71L9.187 3.275C9.074 3.23 9 3.121 9 3C9 2.879 9.074 2.77 9.187 2.725L10.29 2.29L10.725 1.187C10.77 1.074 10.879 1 11 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 8H4.667L3 13L2 16V20H4M4 20C4 21.105 4.895 22 6 22C7.105 22 8 21.105 8 20M4 20C4 18.895 4.895 18 6 18C7.105 18 8 18.895 8 20M3 13H9M9 8H13L18 13.667M9 8V13M9 13H16L18 13.667L22 15V20H19M19 20C19 21.105 18.105 22 17 22C15.895 22 15 21.105 15 20M19 20C19 18.895 18.105 18 17 18C15.895 18 15 18.895 15 20M8 20H15"/>
      <path d="M19.549 1.374L20.42 3.58L22.626 4.451C22.852 4.54 23 4.758 23 5C23 5.242 22.852 5.46 22.626 5.549L20.42 6.42L19.549 8.626C19.46 8.852 19.242 9 19 9C18.758 9 18.54 8.852 18.451 8.626L17.58 6.42L15.374 5.549C15.148 5.46 15 5.242 15 5C15 4.758 15.148 4.54 15.374 4.451L17.58 3.58L18.451 1.374C18.54 1.148 18.758 1 19 1C19.242 1 19.46 1.148 19.549 1.374Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
