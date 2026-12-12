import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Shader({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L12 2Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M4 7.0508C5.1255 6.4005 6.2937 6.05 7.5 6.05C9.3092 6.05 11.0327 6.8384 12.6549 8.2443C14.0327 9.4384 15.3092 9.95 16.5 9.95C17.5908 9.95 18.7534 9.5207 20 8.5309L20 10.9492C18.8745 11.5995 17.7063 11.95 16.5 11.95C14.6908 11.95 12.9673 11.1616 11.3451 9.7557C9.9673 8.5616 8.6908 8.05 7.5 8.05C6.4092 8.05 5.2466 8.4793 4 9.4691L4 7.0508ZM4 13.0508C5.1255 12.4005 6.2937 12.05 7.5 12.05C9.3092 12.05 11.0327 12.8384 12.6549 14.2443C14.0327 15.4384 15.3092 15.95 16.5 15.95C17.5908 15.95 18.7534 15.5207 20 14.5309L20 16.9492C18.8745 17.5995 17.7063 17.95 16.5 17.95C14.6908 17.95 12.9673 17.1616 11.3451 15.7557C9.9673 14.5616 8.6908 14.05 7.5 14.05C6.4092 14.05 5.2466 14.4793 4 15.4691L4 13.0508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
