import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CameraMovie({ size = 24, ...props }: IconProps) {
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
      <path d="M13.8157 2.809C14.5668 4.0278 15 5.4633 15 7C15 8.0609 14.7935 9.0736 14.4185 10L12.1974 10C12.7078 9.1175 13 8.0929 13 7C13 3.6862 10.3138 1 7 1C3.6862 1 1 3.6862 1 7C1 8.7771 1.7725 10.3736 3 11.4723L3 17C3 17.5523 3.4477 18 4 18L16 18C16.5523 18 17 17.5523 17 17L17 16.8318L21.6557 18.5389C21.9625 18.6513 22.3048 18.6069 22.5726 18.4198C22.8404 18.2328 23 17.9267 23 17.6L23 10.4C23 10.0733 22.8404 9.7672 22.5726 9.5802C22.3048 9.3931 21.9625 9.3487 21.6557 9.4611L17.4788 10.9927C18.425 9.932 19 8.5332 19 7C19 4.3876 17.3306 2.1653 15.0004 1.3415C14.6007 1.2003 14.1553 1.3264 13.889 1.6563C13.6227 1.9861 13.5933 2.4481 13.8157 2.809Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M16 10L4 10C3.4477 10 3 10.4477 3 11L3 17C3 17.5523 3.4477 18 4 18L16 18C16.5523 18 17 17.5523 17 17L17 16.8318L21.6557 18.5389C21.9625 18.6513 22.3048 18.6069 22.5726 18.4198C22.8404 18.2328 23 17.9267 23 17.6L23 10.4C23 10.0733 22.8404 9.7672 22.5726 9.5802C22.3048 9.3931 21.9625 9.3487 21.6557 9.4611L17 11.1682L17 11C17 10.4477 16.5523 10 16 10ZM8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M10 17L5.3014 22.3394M10 17L14.6986 22.3394"/>
    </svg>
  )
}
