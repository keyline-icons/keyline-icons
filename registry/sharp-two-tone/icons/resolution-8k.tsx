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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 3L22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 4L22 4L22 20L2 20L2 4Z"/>
      <path d="M7.9325 11.76C6.8942 11.76 6.0525 10.9183 6.0525 9.88C6.0525 8.8417 6.8942 8 7.9325 8C8.9708 8 9.8125 8.8417 9.8125 9.88C9.8125 10.9183 8.9708 11.76 7.9325 11.76ZM7.9325 11.76C9.1033 11.76 10.0525 12.7092 10.0525 13.88C10.0525 15.0508 9.1033 16 7.9325 16C6.7617 16 5.8125 15.0508 5.8125 13.88C5.8125 12.7092 6.7617 11.76 7.9325 11.76ZM13.6825 7.25L13.6825 16.75M18.382 7.7801L13.6825 12.96M15.3812 11.0199L18.2838 16.1801" strokeWidth={1.5 * k}/>
    </svg>
  )
}
