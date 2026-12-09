import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseOff({ size = 24, ...props }: IconProps) {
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
      <path d="M20.5617 20.5617C20.0348 21.4244 19.0846 22.0002 17.9998 22.0002L5.9998 22.0002C4.3431 22.0002 3.0001 20.6569 2.9998 19.0002L2.9998 11.3108L2.6463 11.6106C2.225 11.9675 1.5941 11.9147 1.2371 11.4934C0.8802 11.072 0.932 10.4412 1.3534 10.0842L6.0798 6.0798ZM19.2927 15.0501L9.1445 4.9019C8.957 4.7144 8.8516 4.46 8.8516 4.1948C8.8516 3.9009 8.9809 3.6218 9.2052 3.4318L10.0604 2.7073C11.1794 1.7594 12.8203 1.7593 13.9393 2.7073L22.6463 10.0842C23.0676 10.4412 23.1194 11.072 22.7625 11.4934C22.4056 11.9147 21.7747 11.9674 21.3533 11.6106L20.9998 11.3108L20.9998 14.343C20.9998 14.8953 20.5521 15.343 19.9998 15.343C19.7346 15.343 19.4802 15.2376 19.2927 15.0501Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 10.8473L6.7895 6.7895M4 9.1528L4 19C4 20.1046 4.8954 21 6 21L18 21C18.8111 21 19.5094 20.5172 19.8233 19.8233M2 2L22 22"/>
    </svg>
  )
}
