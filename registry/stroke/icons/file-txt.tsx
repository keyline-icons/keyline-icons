import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileTxt({ size = 24, ...props }: IconProps) {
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
      <path d="M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20"/>
      <path d="M2.75 15.25L6.5833 15.25M4.6666 15.25L4.6666 22.25M10.0829 15.25L13.9161 22.25M13.9161 15.25L10.0829 22.25M17.4167 15.25L21.25 15.25M19.3334 15.25L19.3334 22.25" strokeWidth={1.5 * k}/>
    </svg>
  )
}
