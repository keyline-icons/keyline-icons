import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HandHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M16.2002 1C19.3617 1.0001 21.9998 3.4678 22 6.5996C22 9.239 20.4065 11.2998 18.5449 13.0518C18.6885 12.1364 18.412 11.168 17.707 10.4629C16.5354 9.2912 14.6345 9.2912 13.4629 10.4629L11.2285 12.6963C10.7794 12.2657 10.1713 12 9.5 12L6.7139 12C6.6204 12 6.528 12.0086 6.4365 12.0215C5.0449 10.494 4 8.7342 4 6.5996C4.0002 3.4678 6.6383 1.0001 9.7998 1C10.9879 1 12.06 1.3577 13 1.9648C13.94 1.3577 15.0121 1 16.2002 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13.4629 10.4631C14.6345 9.29144 16.5354 9.29144 17.707 10.4631C18.8785 11.6347 18.8786 13.5356 17.707 14.7072L13 19.4142C12.625 19.7891 12.1163 20.0001 11.5859 20.0002H5.41406L3.70703 21.7072C3.42105 21.993 2.99076 22.0787 2.61719 21.924C2.24366 21.7693 2.00015 21.4045 2 21.0002V16.3C2 16.0348 2.10549 15.7805 2.29297 15.593L5.2998 12.5861C5.67473 12.2112 6.18353 12.0003 6.71387 12.0002H9.5C10.1713 12.0002 10.7794 12.2659 11.2285 12.6965L13.4629 10.4631Z" fill="currentColor" stroke="none"/>
      <path d="M3 13V23"/>
    </svg>
  )
}
