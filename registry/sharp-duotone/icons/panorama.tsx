import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Panorama({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 4.8645C15.1168 4.8645 18.253 4.2695 21.6653 3.0577C21.7728 3.0195 21.886 3 22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21C21.886 21 21.7728 20.9805 21.6653 20.9423C14.8818 18.5332 9.1182 18.5332 2.3347 20.9423C2.2272 20.9805 2.114 21 2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3C2.114 3 2.2272 3.0195 2.3347 3.0577C5.747 4.2695 8.8832 4.8645 12 4.8645Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M23 17.7067L23 20C23 20.5523 22.5523 21 22 21C21.886 21 21.7728 20.9805 21.6653 20.9423C16.422 19.0802 11.788 18.6574 6.8214 19.6739L14.5 11.7ZM9 10C9 10.8284 8.3284 11.5 7.5 11.5C6.6716 11.5 6 10.8284 6 10C6 9.1716 6.6716 8.5 7.5 8.5C8.3284 8.5 9 9.1716 9 10Z" fill="currentColor"/>
    </svg>
  )
}
