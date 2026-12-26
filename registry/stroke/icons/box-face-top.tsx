import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxFaceTop({ size = 24, ...props }: IconProps) {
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
      <path d="M11.1236 2.2022C11.6768 1.9326 12.3232 1.9326 12.8764 2.2022L21.4382 6.3761C22.1873 6.7413 22.1873 7.8087 21.4382 8.1739L12.4382 12.5614C12.1616 12.6962 11.8384 12.6962 11.5618 12.5614L2.5618 8.1739C1.8127 7.8087 1.8127 6.7413 2.5618 6.3761ZM2 12.35L2 15.9263C2 16.6786 2.4221 17.3672 3.0925 17.7086L11.0925 21.7822C11.6627 22.0726 12.3373 22.0726 12.9075 21.7822L20.9075 17.7086C21.5779 17.3672 22 16.6786 22 15.9263L22 12.35M12 16.6625L12 22"/>
    </svg>
  )
}
