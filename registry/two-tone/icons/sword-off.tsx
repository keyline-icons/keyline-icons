import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SwordOff({ size = 24, ...props }: IconProps) {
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
      <path d="M14.4749 14.4749L8.9749 19.9749C8.7874 20.1624 8.533 20.2678 8.2678 20.2678C8.0026 20.2678 7.7482 20.1624 7.5607 19.9749L4.0251 16.4393C3.8376 16.2518 3.7322 15.9974 3.7322 15.7322C3.7322 15.467 3.8376 15.2126 4.0251 15.0251L9.5251 9.5251ZM14.7794 4.2709C15.2184 3.8317 15.7538 3.5009 16.3428 3.3045L20.0257 2.077C20.6105 1.8821 21.1905 2.0692 21.5607 2.4393C21.9308 2.8095 22.1179 3.3895 21.923 3.9743L20.6955 7.6571C20.4991 8.2462 20.1683 8.7816 19.729 9.2207L17.3033 11.6464C17.1158 11.834 16.8614 11.9393 16.5962 11.9393C16.331 11.9393 16.0766 11.834 15.8891 11.6464L12.3536 8.1109C12.166 7.9234 12.0607 7.669 12.0607 7.4038C12.0607 7.1386 12.166 6.8842 12.3536 6.6967Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13.7678 13.7678L8.2678 19.2678L4.7322 15.7322L10.2322 10.2322M3 14L10 21M6.5 17.5L3 21M2 2L22 22"/>
    </svg>
  )
}
