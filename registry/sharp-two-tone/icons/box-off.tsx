import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxOff({ size = 24, ...props }: IconProps) {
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
      <path d="M19.4835 19.4835L12.4362 22.8998C12.3002 22.9657 12.1511 23 12 23C11.8489 23 11.6998 22.9657 11.5638 22.8998L1.5638 18.0521C1.219 17.885 1 17.5355 1 17.1523L1 6.8477C1 6.4645 1.219 6.115 1.5638 5.9479L4.5165 4.5165ZM7.3739 3.1313L11.5638 1.1002C11.6998 1.0342 11.8489 1 12 1C12.1511 1 12.3002 1.0342 12.4362 1.1002L21.9864 5.7298L14.0576 9.8149ZM23 7.4574L23 18.7574L15.5424 11.2998Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 12L12 22M18.735 18.735L12 22L2 17.1523L2 6.8477L5.265 5.265M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
