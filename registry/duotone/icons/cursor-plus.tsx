import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CursorPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M2.2935 2.05C2.5165 1.9938 2.7555 1.9825 2.9996 2.0266C3.0808 2.0412 3.1627 2.0618 3.2447 2.0891L19.8384 7.6135C19.885 7.629 19.9304 7.6457 19.9742 7.6642C20.0621 7.7014 20.1445 7.7442 20.2213 7.7922C20.3745 7.8881 20.5054 8.0045 20.6138 8.135C20.7495 8.2981 20.8498 8.4837 20.9146 8.6799C20.9664 8.8368 20.9956 9.0006 21.0015 9.1652C21.006 9.2886 20.9977 9.4126 20.9761 9.5344C20.9546 9.6561 20.9193 9.7757 20.8717 9.8908C20.7603 10.1598 20.5777 10.4041 20.3218 10.591C20.2123 10.671 20.0891 10.7405 19.9527 10.7971L12.9683 13.6945L9.5328 21.0207C9.5122 21.0645 9.4905 21.1069 9.4674 21.1476C8.7501 22.4107 6.8234 22.2451 6.3677 20.8146L1.0836 4.217C0.9378 3.7588 0.9923 3.3123 1.1802 2.9416C1.351 2.6047 1.6319 2.3303 1.9722 2.1662C2.0062 2.1498 2.0407 2.1344 2.0758 2.1203C2.1462 2.0919 2.2191 2.0687 2.2935 2.05Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 15L19 21M16 18L22 18"/>
    </svg>
  )
}
