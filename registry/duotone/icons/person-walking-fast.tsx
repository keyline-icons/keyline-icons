import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PersonWalkingFast({ size = 24, ...props }: IconProps) {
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
      <path d="M12.5591 17.8819L12.0278 18.9443C12.0093 18.9814 11.9885 19.0173 11.9655 19.0518L10 22" fill="none" strokeOpacity="0.4"/>
      <path d="M16 8L14.6253 13.4989C14.5467 13.8132 14.6253 14.1462 14.8362 14.3922L17.3725 17.3513C17.4567 17.4495 17.521 17.5631 17.5619 17.6858L19 22M10 14L11.3528 10.3925C11.447 10.1414 11.638 9.9387 11.883 9.8298L16 8L18.2963 11.6741C18.4274 11.8839 18.6317 12.0376 18.8696 12.1056L22 13M2 6L8 6M2 10L5 10" fill="none"/>
      <path d="M19 3C19 4.1046 18.1046 5 17 5C15.8954 5 15 4.1046 15 3C15 1.8954 15.8954 1 17 1C18.1046 1 19 1.8954 19 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
