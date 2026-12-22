import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Cannon({ size = 24, ...props }: IconProps) {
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
      <path d="M1.5702 8.417L3.5756 14.3892C3.6622 14.6471 3.8501 14.8585 4.096 14.9748C4.2668 15.0557 4.4555 15.0857 4.64 15.0641C4.6304 15.2082 4.6256 15.3535 4.6256 15.5C4.6256 19.09 7.5357 22 11.1256 22C14.7156 22 17.6256 19.09 17.6256 15.5C17.6256 13.6987 16.8929 12.0685 15.7093 10.8913L18.9571 9.6576L22.1403 9.2066C22.4367 9.1646 22.6987 8.992 22.8543 8.7363C23.0099 8.4805 23.0427 8.1685 22.9438 7.886L21.1169 2.6695C21.023 2.4012 20.8193 2.1857 20.5569 2.0766C20.2945 1.9675 19.998 1.9752 19.7417 2.0979L16.9241 3.4453L2.2743 7.1289C2.0041 7.1968 1.7744 7.3745 1.6407 7.6191C1.5071 7.8636 1.4815 8.1528 1.5702 8.417Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M17.6256 15.5C17.6256 19.09 14.7156 22 11.1256 22C7.5357 22 4.6256 19.09 4.6256 15.5C4.6256 11.9101 7.5357 9 11.1256 9C14.7156 9 17.6256 11.9101 17.6256 15.5ZM13.6256 15.5C13.6256 14.1193 12.5064 13 11.1256 13C9.7449 13 8.6256 14.1193 8.6256 15.5C8.6256 16.8808 9.7449 18 11.1256 18C12.5064 18 13.6256 16.8808 13.6256 15.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M6.3914 18.2996L1.5015 21.1342"/>
    </svg>
  )
}
