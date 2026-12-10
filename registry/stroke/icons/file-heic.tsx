import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileHeic({ size = 24, ...props }: IconProps) {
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
      <path d="M1.75 15.2491L1.75 22.2491M5.3346 15.2491L5.3346 22.2491M1.75 18.7491L5.3346 18.7491M11.7358 15.2491L8.9193 15.2491L8.9193 22.2491L11.7358 22.2491M8.9193 18.7491L11.1725 18.7491M15.3204 15.2491L15.3204 22.2491M22.25 16.1241C21.8446 15.4377 21.0174 15.1029 20.2335 15.308C19.4496 15.513 18.9047 16.2068 18.905 16.9991L18.905 20.4991C18.9047 21.2915 19.4496 21.9853 20.2335 22.1903C21.0174 22.3954 21.8446 22.0606 22.25 21.3741" strokeWidth={1.5 * k}/>
    </svg>
  )
}
