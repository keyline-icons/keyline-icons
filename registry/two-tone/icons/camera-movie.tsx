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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16.2678 17.2678C16.4303 17.1052 16.5707 16.9193 16.6839 16.7159L20.3114 18.046C20.924 18.2706 21.6104 18.1814 22.1453 17.8078C22.68 17.4343 23 16.8206 23 16.1682L23 11.8318C23 11.1794 22.68 10.5657 22.1451 10.192C21.6104 9.8186 20.924 9.7294 20.3114 9.954L17.4788 10.9926C18.425 9.932 19 8.5332 19 7C19 3.6862 16.3138 1 13 1C11.9071 1 10.8825 1.2922 10 1.8026C9.1175 1.2922 8.0929 1 7 1C3.6862 1 1 3.6862 1 7C1 8.7771 1.7725 10.3736 3 11.4723L3 15.5C3 16.1844 3.281 16.8165 3.7322 17.2678C4.1835 17.719 4.8156 18 5.5 18L14.5 18C15.1844 18 15.8165 17.719 16.2678 17.2678Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 11C2.741 10.0557 2 8.5738 2 7C2 4.2386 4.2386 2 7 2C9.7614 2 12 4.2386 12 7C12 8.5738 11.259 10.0557 10 11M10 3C10.8655 2.3509 11.9181 2 13 2C15.7614 2 18 4.2386 18 7C18 8.5738 17.259 10.0557 16 11M4 11L16 11L16 15.5C16 16.3284 15.3284 17 14.5 17L5.5 17C4.6716 17 4 16.3284 4 15.5L4 11ZM16 12.6L20.6557 10.8929C20.9625 10.7804 21.3048 10.8249 21.5726 11.0119C21.8404 11.199 22 11.5051 22 11.8318L22 16.1682C22 16.4949 21.8404 16.801 21.5726 16.9881C21.3048 17.1751 20.9625 17.2196 20.6557 17.1071L16 15.4M10 17L5.6 22M10 17L14.4 22"/>
      <path d="M8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
