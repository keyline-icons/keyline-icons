import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CoinsX({ size = 24, ...props }: IconProps) {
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
      <path d="M11 15.5C11 13.0675 14.3794 12 17 12C19.6206 12 23 13.0675 23 15.5L23 19.5C23 21.9325 19.6206 23 17 23C14.3794 23 11 21.9325 11 19.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M22 15.5C22 16.8807 19.7614 18 17 18C14.2386 18 12 16.8807 12 15.5C12 14.1193 14.2386 13 17 13C19.7614 13 22 14.1193 22 15.5ZM12 15.5L12 19.5C12 20.8807 14.2386 22 17 22C19.7614 22 22 20.8807 22 19.5L22 15.5M12 4.5C12 5.8807 9.7614 7 7 7C4.2386 7 2 5.8807 2 4.5C2 3.1193 4.2386 2 7 2C9.7614 2 12 3.1193 12 4.5ZM2 4.5L2 12.5C2 13.2504 2.6742 13.9612 3.8365 14.436C4.9987 14.9108 6.5261 15.0994 7.9968 14.9498L8.8956 14.8584M2 8.5C2 9.2523 2.6776 9.9647 3.8449 10.4394C5.0122 10.9142 6.545 11.1008 8.0182 10.9476L8.9148 10.8544M15.7071 1.7071L22.2929 8.2929M22.2929 1.7071L15.7071 8.2929"/>
    </svg>
  )
}
