import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Jellyfish({ size = 24, ...props }: IconProps) {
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
      <path d="M4.927 4.099C3.145 5.993 2.055 8.578 2 11.38C1.993 11.74 2.108 12.092 2.326 12.379C3.195 13.522 4.554 14.2 5.999 14.2C7.094 14.2 8.147 13.835 8.999 13.178C9.852 13.835 10.905 14.2 12 14.2C13.095 14.2 14.148 13.835 15.001 13.178C15.853 13.835 16.906 14.2 18.001 14.2C19.446 14.2 20.805 13.522 21.674 12.379C21.892 12.092 22.007 11.74 22 11.38C21.945 8.578 20.855 5.993 19.073 4.099C17.29 2.204 14.794 1 12 1C9.206 1 6.71 2.204 4.927 4.099Z" fill="currentColor" stroke="none"/>
      <path d="M5.9987 13.2C6.7027 14.1897 7.0548 15.3867 6.9989 16.6C6.9408 17.8615 6.4458 19.0635 5.5986 20M12 13.2C12.95 13.82 13.3 15.2 12.79 16.4C12.36 17.41 11.4 17.98 10.9998 19C10.5346 20.1094 10.9622 21.3917 12 22M18.0012 13.2C17.2972 14.1897 16.9451 15.3867 17.001 16.6C17.0591 17.8615 17.5542 19.0635 18.4013 20"/>
    </svg>
  )
}
