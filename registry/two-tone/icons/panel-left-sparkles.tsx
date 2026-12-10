import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PanelLeftSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M8 4H5C3.3431 4 2 5.343 2 7V19C2 20.657 3.3431 22 5 22H8Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M20 12V19C20 20.657 18.6569 22 17 22H5C3.3431 22 2 20.657 2 19V7C2 5.343 3.3431 4 5 4H12M8 4V22"/>
      <path d="M19.5492 1.374L20.1373 2.865C20.3173 3.321 20.6787 3.683 21.1352 3.863L22.6261 4.451C22.8518 4.54 23 4.758 23 5C23 5.242 22.8518 5.46 22.6261 5.549L21.1352 6.137C20.6787 6.317 20.3173 6.679 20.1373 7.135L19.5492 8.626C19.4603 8.852 19.2424 9 19 9C18.7576 9 18.5397 8.852 18.4508 8.626L17.8627 7.135C17.6827 6.679 17.3213 6.317 16.8648 6.137L15.3739 5.549C15.1482 5.46 15 5.242 15 5C15 4.758 15.1482 4.54 15.3739 4.451L16.8648 3.863C17.3213 3.683 17.6827 3.321 17.8627 2.865L18.4508 1.374C18.5397 1.148 18.7576 1 19 1C19.2424 1 19.4603 1.148 19.5492 1.374Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M13.8433 7.234L14.2108 8.165C14.3233 8.451 14.5492 8.677 14.8345 8.789L15.7663 9.157C15.9074 9.212 16 9.349 16 9.5C16 9.651 15.9074 9.788 15.7663 9.843L14.8345 10.211C14.5492 10.323 14.3233 10.549 14.2108 10.835L13.8433 11.766C13.7877 11.907 13.6515 12 13.5 12C13.3485 12 13.2123 11.907 13.1567 11.766L12.7892 10.835C12.6767 10.549 12.4508 10.323 12.1655 10.211L11.2337 9.843C11.0926 9.788 11 9.651 11 9.5C11 9.349 11.0926 9.212 11.2337 9.157L12.1655 8.789C12.4508 8.677 12.6767 8.451 12.7892 8.165L13.1567 7.234C13.2123 7.093 13.3485 7 13.5 7C13.6515 7 13.7877 7.093 13.8433 7.234Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
