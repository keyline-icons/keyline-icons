import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MeshTriangles({ size = 24, ...props }: IconProps) {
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
      <path d="M7.5423 3.5998C7.7013 3.2355 8.0611 3 8.4587 3L17.3997 3C17.8063 3 18.1723 3.2461 18.3258 3.6226L21.926 12.4562C22.0792 12.832 21.99 13.2631 21.7004 13.5474L14.3987 20.7137C14.1322 20.9753 13.7421 21.0666 13.3873 20.9505L2.6893 17.4506C2.1286 17.2672 1.8477 16.6407 2.0838 16.1ZM12 11.5L7.9111 3.1633M12 11.5L17.9577 3.1701M12 11.5L21.9793 13.0361M12 11.5L13.9261 20.9737M12 11.5L2.0878 16.9093"/>
    </svg>
  )
}
