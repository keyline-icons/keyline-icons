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
      <path d="M16.6256 15.5C16.6256 18.5377 14.1632 21 11.1256 21C8.0879 21 5.6256 18.5377 5.6256 15.5C5.6256 12.4624 8.0879 10 11.1256 10C14.1632 10 16.6256 12.4624 16.6256 15.5ZM5.9979 13.5108L4.5236 14.0709L2.5182 8.0987L17.2651 4.3907L20.1731 3L22 8.2165L18.7063 8.6831L13.6392 10.608M6.3914 18.2996L1.5015 21.1342"/>
      <path d="M12.6256 15.5C12.6256 16.3285 11.954 17 11.1256 17C10.2971 17 9.6256 16.3285 9.6256 15.5C9.6256 14.6716 10.2971 14 11.1256 14C11.954 14 12.6256 14.6716 12.6256 15.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
