import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CursorRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M1.0731 2.9521C0.7001 1.7799 1.8182 0.6939 2.9744 1.0791L14.7322 4.9951C16.0456 5.4331 16.1128 7.2663 14.8328 7.7978L9.9881 9.8076L7.6014 14.9003C7.0237 16.1328 5.2309 16.0187 4.8172 14.7197L1.0731 2.9521Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M18 14C20.2091 14 22 15.7909 22 18C22 20.2091 20.2091 22 18 22C15.7909 22 14 20.2091 14 18C14 15.7909 15.7909 14 18 14Z"/>
      <path d="M18 17C18.5523 17 19 17.4477 19 18C19 18.5523 18.5523 19 18 19C17.4477 19 17 18.5523 17 18C17 17.4477 17.4477 17 18 17Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
