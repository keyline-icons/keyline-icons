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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M17.4838 5.8012L21.9838 8.3437C22.6118 8.6985 23 9.3639 23 10.085L23 13.915C23 14.6361 22.6118 15.3015 21.9838 15.6564L12.9838 20.7413C12.3733 21.0863 11.6267 21.0863 11.0162 20.7413L2.0162 15.6563C1.3882 15.3015 1 14.6361 1 13.915L1 10.085C1 9.3639 1.3882 8.6985 2.0162 8.3436L11.0162 3.2587C11.6267 2.9137 12.3733 2.9137 12.9838 3.2587Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M17 13.4749L12.4919 16.022C12.3418 16.1068 12.1724 16.1514 12 16.1514C11.8276 16.1514 11.6582 16.1068 11.5081 16.022L7 13.4749L12 10.65ZM14.0329 9.5014L19.0329 6.6764L21.9838 8.3437C22.6118 8.6985 23 9.3639 23 10.0849L19.0328 12.3264ZM7 5.5278L11.0162 3.2587C11.6267 2.9137 12.3733 2.9137 12.9838 3.2587L17 5.5278L12 8.3528ZM9.9671 9.5014L4.9672 12.3264L1 10.0849C1 9.3639 1.3882 8.6985 2.0162 8.3436L4.9671 6.6764Z" fill="currentColor"/>
    </svg>
  )
}
