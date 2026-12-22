import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Eggplant({ size = 24, ...props }: IconProps) {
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
      <path d="M10.1722 6.2768C11.2012 5.0484 11.9279 4.2524 13.4 3.4286C14.628 2.7413 16.0246 2.3213 17.4 2.6122C18.9424 2.9385 20.1432 4.0803 20.9 5.4694C22.2875 8.0159 22.0448 10.3023 21.025 12.8388L17.6 9.7551L13.6 12.8164L14 7.5102ZM12.6693 7.0814C11.3707 8.2135 9.9366 9.1801 8.4 9.9592C6.726 10.8079 4.9031 11.4567 3.6 12.8163C2.5961 13.8638 2 15.2436 2 16.6939C2 19.7185 4.6827 22 7.8 22C11.094 22 14.0759 20.2444 16.2 17.7143C17.7538 15.8635 18.8191 13.6528 19.2984 11.2843M19.532 3.7182C19.8234 3.1713 20.2628 2.7173 20.8 2.4082C21.1697 2.1954 21.5773 2 22 2L23 2"/>
    </svg>
  )
}
