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
      <path d="M14.4749 14.4749L9.682 19.2678L10.7071 20.2929C11.0976 20.6834 11.0976 21.3166 10.7071 21.7071C10.3166 22.0976 9.6834 22.0976 9.2929 21.7071L6.5 18.9142L3.7071 21.7071C3.3166 22.0976 2.6834 22.0976 2.2929 21.7071C1.9024 21.3166 1.9024 20.6834 2.2929 20.2929L5.0858 17.5L2.2929 14.7071C1.9024 14.3166 1.9024 13.6834 2.2929 13.2929C2.6834 12.9024 3.3166 12.9024 3.7071 13.2929L4.7322 14.318L9.5251 9.5251ZM14.7794 4.2709C15.2184 3.8317 15.7538 3.5009 16.3428 3.3045L20.0257 2.077C20.6105 1.8821 21.1905 2.0692 21.5607 2.4393C21.9308 2.8095 22.1179 3.3895 21.923 3.9743L20.6955 7.6571C20.4991 8.2462 20.1683 8.7816 19.729 9.2207L17.3033 11.6464C17.1158 11.834 16.8614 11.9393 16.5962 11.9393C16.331 11.9393 16.0766 11.834 15.8891 11.6464L12.3536 8.1109C12.166 7.9234 12.0607 7.669 12.0607 7.4038C12.0607 7.1386 12.166 6.8842 12.3536 6.6967Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
