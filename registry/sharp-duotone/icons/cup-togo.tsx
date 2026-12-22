import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CupTogo({ size = 24, ...props }: IconProps) {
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
      <path d="M19.6385 7L18.163 1.7304C18.0421 1.2985 17.6484 1 17.2 1L6.8 1C6.3516 1 5.9579 1.2985 5.837 1.7304L4.3615 7L3.6911 7L5.7088 22.1322C5.775 22.629 6.1988 23 6.7 23L17.3 23C17.8012 23 18.225 22.629 18.2912 22.1322L20.3089 7Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M19.3585 6L18.163 1.7304C18.0421 1.2985 17.6484 1 17.2 1L6.8 1C6.3516 1 5.9579 1.2985 5.837 1.7304L4.6415 6L3 6L3 8L21 8L21 6ZM4.0912 10L5.1578 18L18.8422 18L19.9088 10ZM10.7898 12L10.9676 16L8.9657 16L8.7879 12ZM15.2121 12L15.0343 16L13.0324 16L13.2102 12Z" fill="currentColor"/>
    </svg>
  )
}
