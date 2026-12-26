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
      <path d="M11.5081 4.1293C11.8134 3.9568 12.1866 3.9568 12.4919 4.1293L21.4919 9.2143C21.8059 9.3917 22 9.7244 22 10.085L22 13.915C22 14.2756 21.8059 14.6083 21.4919 14.7857L12.4919 19.8707C12.1866 20.0432 11.8134 20.0432 11.5081 19.8707L2.5081 14.7857C2.1941 14.6083 2 14.2756 2 13.915L2 10.085C2 9.7244 2.1941 9.3917 2.5081 9.2143ZM2.35 9.7014L12 15.1514L21.65 9.7014M12 15.1514L12 19.9986M17 6.6764L7 12.3264M7 6.6764L17 12.3264"/>
    </svg>
  )
}
