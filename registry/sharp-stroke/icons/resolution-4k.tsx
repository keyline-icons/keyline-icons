import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Resolution4k({ size = 24, ...props }: IconProps) {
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
      <path d="M2 4L22 4L22 20L2 20L2 4Z"/>
      <path d="M5.7475 7.25L5.7475 13.6L10.9975 13.6M9.1225 7.25L9.1225 16.75M13.7475 7.25L13.7475 16.75M18.447 7.7801L13.7475 12.96M15.4462 11.0199L18.3488 16.1801" strokeWidth={1.5 * k}/>
    </svg>
  )
}
