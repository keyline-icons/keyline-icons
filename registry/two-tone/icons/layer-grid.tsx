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
      <path d="M17.4838 5.8012L21.9838 8.3437C22.6118 8.6985 23 9.3639 23 10.085L23 13.915C23 14.6361 22.6118 15.3015 21.9838 15.6564L12.9838 20.7413C12.3733 21.0863 11.6267 21.0863 11.0162 20.7413L2.0162 15.6563C1.3882 15.3015 1 14.6361 1 13.915L1 10.085C1 9.3639 1.3882 8.6985 2.0162 8.3436L11.0162 3.2587C11.6267 2.9137 12.3733 2.9137 12.9838 3.2587Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11.5081 4.1293C11.8134 3.9568 12.1866 3.9568 12.4919 4.1293L21.4919 9.2143C21.8059 9.3917 22 9.7244 22 10.085L22 13.915C22 14.2756 21.8059 14.6083 21.4919 14.7857L12.4919 19.8707C12.1866 20.0432 11.8134 20.0432 11.5081 19.8707L2.5081 14.7857C2.1941 14.6083 2 14.2756 2 13.915L2 10.085C2 9.7244 2.1941 9.3917 2.5081 9.2143ZM2.35 9.7014L12 15.1514L21.65 9.7014M12 15.1514L12 19.9986M17 6.6764L7 12.3264M7 6.6764L17 12.3264"/>
    </svg>
  )
}
