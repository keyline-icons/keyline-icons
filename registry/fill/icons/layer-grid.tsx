import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LayerGrid({ size = 24, ...props }: IconProps) {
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
      <path d="M2.1375 9.5791L12 15.1514L21.8626 9.579C21.9498 9.7278 21.9986 9.899 22 10.0773L22 13.9228C21.9973 14.2749 21.8095 14.5996 21.506 14.7777L12.4798 19.8775C12.1785 20.0423 11.8137 20.041 11.5135 19.8737L2.4981 14.78C2.19 14.6012 2 14.2718 2 13.9151L2 10.0851C2 9.904 2.049 9.73 2.1375 9.5791Z" fill="currentColor" stroke="none"/>
      <path d="M11.5081 4.1293C11.8134 3.9568 12.1866 3.9568 12.4919 4.1293L21.4919 9.2143C21.8059 9.3917 22 9.7244 22 10.085L22 13.915C22 14.2756 21.8059 14.6083 21.4919 14.7857L12.4919 19.8707C12.1866 20.0432 11.8134 20.0432 11.5081 19.8707L2.5081 14.7857C2.1941 14.6083 2 14.2756 2 13.915L2 10.085C2 9.7244 2.1941 9.3917 2.5081 9.2143ZM2.35 9.7014L12 15.1514L21.65 9.7014M12 15.1514L12 19.9986M17 6.6764L7 12.3264M7 6.6764L17 12.3264"/>
    </svg>
  )
}
