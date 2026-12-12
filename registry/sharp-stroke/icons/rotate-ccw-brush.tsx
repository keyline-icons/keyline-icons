import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function RotateCcwBrush({ size = 24, ...props }: IconProps) {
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
      <path d="M11.0107 16.5C12.2707 17.04 12.6307 18.48 11.8207 19.56C10.8307 20.82 8.6707 21 6.8707 21C7.9507 20.19 7.6807 19.02 8.2207 17.85C8.7607 16.59 10.0207 16.05 11.0107 16.5ZM3.1937 9.1454L3.0978 9.753C2.8716 11.1869 3.036 12.6781 3.609 14.0615C3.8903 14.7406 4.2596 15.3685 4.7016 15.9328L5.0019 16.3162M4.7443 5.9703L5.197 5.4932C6.9344 3.6624 9.4338 2.7588 11.9403 3.0555C13.459 3.2352 14.8723 3.8428 16.0311 4.78L16.4023 5.0802M4.0344 2.1414L4.62 6.24L8.7186 5.6544M10.9744 16.2181L11.1 15.3635C11.2897 14.0725 11.9844 12.9027 13.0393 12.0969L18.6675 7.7995C19.2414 7.361 20.0616 7.4091 20.5777 7.9101C21.0786 8.3972 21.1414 9.1654 20.7259 9.7231L16.4649 15.4418C15.6813 16.4938 14.492 17.1909 13.1695 17.3746C12.9027 17.4207 12.5586 17.3937 12.42 17.3746L12.0564 17.3245"/>
    </svg>
  )
}
