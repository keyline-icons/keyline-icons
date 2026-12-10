import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Resolution8k({ size = 24, ...props }: IconProps) {
  const k = (Number(props.strokeWidth ?? 2) || 2) / 2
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
      <path d="M5 3H19C21.2091 3 23 4.7909 23 7V17C23 19.2091 21.2091 21 19 21H5C2.7909 21 1 19.2091 1 17V7C1 4.7909 2.7909 3 5 3Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 4H19C20.6569 4 22 5.3431 22 7V17C22 18.6569 20.6569 20 19 20H5C3.3431 20 2 18.6569 2 17V7C2 5.3431 3.3431 4 5 4Z"/>
      <path d="M7.935 11.76C6.8967 11.76 6.055 10.9183 6.055 9.88C6.055 8.8417 6.8967 8 7.935 8C8.9733 8 9.815 8.8417 9.815 9.88C9.815 10.9183 8.9733 11.76 7.935 11.76ZM7.935 11.76C9.1058 11.76 10.055 12.7092 10.055 13.88C10.055 15.0508 9.1058 16 7.935 16C6.7642 16 5.815 15.0508 5.815 13.88C5.815 12.7092 6.7642 11.76 7.935 11.76ZM13.685 8L13.685 16M18.185 8L13.685 12.96M15.485 11.2L18.185 16" strokeWidth={1.5 * k}/>
    </svg>
  )
}
