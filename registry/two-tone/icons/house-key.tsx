import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseKey({ size = 24, ...props }: IconProps) {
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
      <path d="M10.0604 2.7073C11.1794 1.7593 12.8203 1.7593 13.9393 2.7073L22.6463 10.0842C23.0676 10.4412 23.1194 11.072 22.7625 11.4934C22.4056 11.9147 21.7747 11.9674 21.3533 11.6106L20.9998 11.3108L20.9998 19.0002C20.9996 20.6569 19.6566 22.0002 17.9998 22.0002L5.9998 22.0002C4.3431 22.0002 3.0001 20.6569 2.9998 19.0002L2.9998 11.3108L2.6463 11.6106C2.225 11.9675 1.5941 11.9147 1.2371 11.4934C0.8802 11.072 0.932 10.4412 1.3534 10.0842Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 10.8473L10.7072 3.4703C11.4532 2.8383 12.5468 2.8383 13.2928 3.4703L22 10.8473M4 9.1528L4 19C4 20.1046 4.8954 21 6 21L18 21C19.1046 21 20 20.1046 20 19L20 9.1528M12 15C12 16.1046 11.1046 17 10 17C8.8954 17 8 16.1046 8 15C8 13.8954 8.8954 13 10 13C11.1046 13 12 13.8954 12 15ZM11.4142 13.5858L14.9 10.1M14.2429 10.7571L15.8036 12.3178"/>
    </svg>
  )
}
