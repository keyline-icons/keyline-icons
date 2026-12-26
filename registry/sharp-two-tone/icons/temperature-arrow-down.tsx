import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TemperatureArrowDown({ size = 24, ...props }: IconProps) {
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
      <path d="M3 6C3 3.2386 5.2386 1 8 1C10.7614 1 13 3.2386 13 6L13 11.101C14.282 12.4094 15 14.1682 15 16C15 19.866 11.866 23 8 23C4.134 23 1 19.866 1 16C1 14.1682 1.718 12.4094 3 11.101Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 6C4 3.7909 5.7909 2 8 2C10.2091 2 12 3.7909 12 6L12 11.5279C13.2726 12.6661 14 14.2926 14 16C14 19.3137 11.3137 22 8 22C4.6863 22 2 19.3137 2 16C2 14.2926 2.7274 12.6661 4 11.5279L4 6ZM8 16L8 10M19 1L19 8M15.7071 4.7071L19 8L22.2929 4.7071"/>
      <path d="M9.5 16C9.5 16.8285 8.8285 17.5 8 17.5C7.1716 17.5 6.5 16.8285 6.5 16C6.5 15.1716 7.1716 14.5 8 14.5C8.8285 14.5 9.5 15.1716 9.5 16Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
