import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PersonWalking({ size = 24, ...props }: IconProps) {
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
      <path d="M8.5591 17.8819L8.0278 18.9443C8.0093 18.9814 7.9885 19.0173 7.9655 19.0518L6 22" fill="none" strokeOpacity="0.4"/>
      <path d="M12 8L10.6253 13.4989C10.5467 13.8132 10.6253 14.1462 10.8362 14.3922L13.3725 17.3513C13.4567 17.4495 13.521 17.5631 13.5619 17.6858L15 22M6 14L7.3528 10.3925C7.447 10.1414 7.638 9.9387 7.883 9.8298L12 8L14.2963 11.6741C14.4274 11.8839 14.6317 12.0376 14.8696 12.1056L18 13" fill="none"/>
      <path d="M15 3C15 4.1046 14.1046 5 13 5C11.8954 5 11 4.1046 11 3C11 1.8954 11.8954 1 13 1C14.1046 1 15 1.8954 15 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
