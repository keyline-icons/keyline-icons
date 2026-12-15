import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PersonTreadmill({ size = 24, ...props }: IconProps) {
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
      <path d="M3 22L18.1421 22C18.6357 22 19.0554 21.6399 19.1305 21.1521L21 9" fill="none" strokeOpacity="0.4"/>
      <path d="M5 10.5L6.6998 8.3753C6.8895 8.1381 7.1768 8 7.4806 8L11 8L13.4544 10.0453C13.7811 10.3176 14.2443 10.3534 14.609 10.1346L16.5 9M11 8L9.3881 11.6268C9.171 12.1153 9.3765 12.6883 9.8547 12.9273L12.1566 14.0783C12.6302 14.3151 12.8371 14.88 12.6286 15.3667L11.5 18M6.6813 15.4812L5.6664 16.7861C5.5574 16.9262 5.4132 17.0347 5.2484 17.1006L3 18" fill="none"/>
      <path d="M14 3C14 4.1046 13.1046 5 12 5C10.8954 5 10 4.1046 10 3C10 1.8954 10.8954 1 12 1C13.1046 1 14 1.8954 14 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
