import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SpeakerOff({ size = 24, ...props }: IconProps) {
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
      <path d="M19.8753 19.9953C19.4329 21.7229 17.8656 23 16 23L8 23C5.7908 23 4 21.2092 4 19L4 5C4 4.726 4.0275 4.4585 4.08 4.2L11.0048 11.1248C9.2772 11.5672 8 13.1345 8 15C8 17.2091 9.7909 19 12 19C13.8655 19 15.4328 17.7228 15.8752 15.9952ZM18.2929 14.0503L6.9672 2.7246C6.7862 2.5437 6.6743 2.2937 6.6743 2.0175C6.6743 1.5043 7.0608 1.0814 7.5587 1.0241C7.7036 1.0082 7.8508 1 8 1L16 1C18.2092 1 20 2.7908 20 5L20 13.3431C20 13.8954 19.5523 14.3431 19 14.3431C18.7239 14.3431 18.4739 14.2312 18.2929 14.0503ZM14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
