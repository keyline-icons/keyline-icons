import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PanelRightSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M16 4H19C20.657 4 22 5.343 22 7V19C22 20.657 20.657 22 19 22H16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 12V19C4 20.657 5.343 22 7 22H19C20.657 22 22 20.657 22 19V7C22 5.343 20.657 4 19 4H12M16 4V22"/>
      <path d="M5.549 1.374L6.137 2.865C6.317 3.321 6.679 3.683 7.135 3.863L8.626 4.451C8.852 4.54 9 4.758 9 5C9 5.242 8.852 5.46 8.626 5.549L7.135 6.137C6.679 6.317 6.317 6.679 6.137 7.135L5.549 8.626C5.46 8.852 5.242 9 5 9C4.758 9 4.54 8.852 4.451 8.626L3.863 7.135C3.683 6.679 3.321 6.317 2.865 6.137L1.374 5.549C1.148 5.46 1 5.242 1 5C1 4.758 1.148 4.54 1.374 4.451L2.865 3.863C3.321 3.683 3.683 3.321 3.863 2.865L4.451 1.374C4.54 1.148 4.758 1 5 1C5.242 1 5.46 1.148 5.549 1.374Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M10.843 7.234L11.211 8.165C11.323 8.451 11.549 8.677 11.835 8.789L12.766 9.157C12.907 9.212 13 9.349 13 9.5C13 9.651 12.907 9.788 12.766 9.843L11.835 10.211C11.549 10.323 11.323 10.549 11.211 10.835L10.843 11.766C10.788 11.907 10.651 12 10.5 12C10.349 12 10.212 11.907 10.157 11.766L9.789 10.835C9.677 10.549 9.451 10.323 9.165 10.211L8.234 9.843C8.093 9.788 8 9.651 8 9.5C8 9.349 8.093 9.212 8.234 9.157L9.165 8.789C9.451 8.677 9.677 8.451 9.789 8.165L10.157 7.234C10.212 7.093 10.349 7 10.5 7C10.651 7 10.788 7.093 10.843 7.234Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
