import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxRotateRight({ size = 24, ...props }: IconProps) {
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
      <path d="M6.25 5.7569L12 8.6319L17.75 5.7569L17.75 11.5081C17.75 11.8869 17.536 12.2331 17.1972 12.4025L12.4472 14.7775C12.1657 14.9183 11.8343 14.9183 11.5528 14.7775L6.8028 12.4025C6.464 12.2331 6.25 11.8869 6.25 11.5081Z" fill="currentColor" stroke="none"/>
      <path d="M11.5528 3.1055C11.8343 2.9647 12.1657 2.9647 12.4472 3.1055L17.1972 5.4805C17.536 5.6499 17.75 5.9962 17.75 6.3749L17.75 11.5081C17.75 11.8869 17.536 12.2331 17.1972 12.4025L12.4472 14.7775C12.1657 14.9183 11.8343 14.9183 11.5528 14.7775L6.8028 12.4025C6.464 12.2331 6.25 11.8869 6.25 11.5081L6.25 6.3749C6.25 5.9962 6.464 5.6499 6.8028 5.4805ZM6.45 5.8569L12 8.6319L17.55 5.8569M12 8.6319L12 14.8711M2 16.8579C4.5299 19.3877 7.9246 20.8647 11.5001 20.9912C15.0756 21.1176 18.5662 19.8842 21.2685 17.5394M17.8579 16.8579L22 16.8579L22 21"/>
    </svg>
  )
}
