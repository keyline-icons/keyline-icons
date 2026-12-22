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
      <path d="M19.3585 6L18.163 1.7304C18.0421 1.2985 17.6484 1 17.2 1L6.8 1C6.3516 1 5.9579 1.2985 5.837 1.7304L4.6415 6L3 6L3 8L3.8245 8L5.7088 22.1322C5.775 22.629 6.1988 23 6.7 23L17.3 23C17.8012 23 18.225 22.629 18.2912 22.1322L20.1755 8L21 8L21 6ZM5.8422 8L18.1578 8L17.8912 10L6.1088 10ZM10.9676 16L8.9657 16L8.7879 12L10.7898 12ZM15.0343 16L13.0324 16L13.2102 12L15.2121 12ZM7.1755 18L16.8245 18L16.4245 21L7.5755 21Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
