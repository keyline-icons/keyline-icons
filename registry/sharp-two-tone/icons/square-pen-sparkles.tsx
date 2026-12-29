import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquarePenSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M9.5 12.5L13.6248 10.8501L19.4874 4.9874C20.1709 4.304 20.1709 3.196 19.4874 2.5126C18.804 1.8291 17.696 1.8291 17.0126 2.5126L11.1499 8.3752Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 2L2 2L2 20L13 20M9.5 12.5L13.6248 10.8501L19.4874 4.9874C20.1709 4.304 20.1709 3.196 19.4874 2.5126C18.804 1.8291 17.696 1.8291 17.0126 2.5126L11.1499 8.3752Z"/>
      <path d="M19.5492 15.3739L20.4196 17.5804L22.6261 18.4508C22.8518 18.5397 23 18.7576 23 19C23 19.2424 22.8518 19.4603 22.6261 19.5492L20.4196 20.4196L19.5492 22.6261C19.4603 22.8518 19.2424 23 19 23C18.7576 23 18.5397 22.8518 18.4508 22.6261L17.5804 20.4196L15.3739 19.5492C15.1482 19.4603 15 19.2424 15 19C15 18.7576 15.1482 18.5397 15.3739 18.4508L17.5804 17.5804L18.4508 15.3739C18.5397 15.1482 18.7576 15 19 15C19.2424 15 19.4603 15.1482 19.5492 15.3739Z" fill="currentColor" stroke="none"/>
      <path d="M21.2746 9.1869L21.7098 10.2902L22.8131 10.7254C22.9259 10.7698 23 10.8788 23 11C23 11.1212 22.9259 11.2302 22.8131 11.2746L21.7098 11.7098L21.2746 12.8131C21.2302 12.9259 21.1212 13 21 13C20.8788 13 20.7698 12.9259 20.7254 12.8131L20.2902 11.7098L19.1869 11.2746C19.0741 11.2302 19 11.1212 19 11C19 10.8788 19.0741 10.7698 19.1869 10.7254L20.2902 10.2902L20.7254 9.1869C20.7698 9.0741 20.8788 9 21 9C21.1212 9 21.2302 9.0741 21.2746 9.1869Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}
