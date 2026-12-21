import { type AppScene, AppWindow, Lights, Shot } from "@/components/apps/kit"
import type { DrawIcon } from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/** The tools two by two, the way the panel stands since the 2026 releases. */
const PS_TOOLS = [
  ["move", "square-dashed"],
  ["lasso", "cursor-dashed-panel"],
  ["crop", "square-x"],
  ["pipette", "bandage"],
  ["brush", "stamp"],
  ["rotate-ccw-brush", "eraser"],
  ["gradient-linear", "droplet"],
  ["circle-half", "sun"],
  ["pen", "type"],
  ["mouse-pointer", "square"],
  ["hand-open", "search"],
] as const

/** Drawn solid in the panel itself. */
const PS_SOLID = new Set(["droplet", "mouse-pointer", "stamp"])

const PS_LAYERS: readonly {
  name: string
  icon?: string
  /** What the mask lets through is white. */
  mask?: string
  on?: boolean
  lock?: boolean
  off?: boolean
}[] = [
  { name: "FIRST LIGHT", icon: "type" },
  { name: "Brightness/Contrast 1", icon: "sun", mask: "bg-white" },
  {
    name: "Warm hills",
    mask: "bg-[linear-gradient(#000_18%,#fff_45%,#fff_62%,#000_70%)]",
    on: true,
  },
  { name: "Date and place", icon: "type", off: true },
  { name: "Background", lock: true },
]

function photoshop(i: DrawIcon) {
  const line = "border-[#383838]"
  const field =
    "flex h-6 items-center rounded-[3px] border border-[#6a6a6a] bg-[#454545] px-2"
  const chosen = "bg-[#e4e4e4] text-[#222]"
  const tab = "flex h-7.5 items-center px-3"
  const photo = <Shot from="scenes" name="loch" />
  return (
    <AppWindow className="flex flex-col bg-[#535353] text-[11.5px] text-[#ececec] ring-black/30">
      <div className="relative flex h-8 shrink-0 items-center justify-center bg-[#424242] font-semibold text-[#c9c9c9]">
        <span className="absolute left-3.5">
          <Lights />
        </span>
        Adobe Photoshop
      </div>
      <div
        className={cn(
          "flex h-10 shrink-0 items-center gap-3 border-b px-3 whitespace-nowrap",
          line
        )}
      >
        {i("home", 18, undefined, true)}
        <span className="flex h-6.5 items-center rounded-full bg-[#464646] text-[11px]">
          <span className="flex h-full items-center gap-1 px-2.5">
            {i("wand-sparkles", 13)}
            AI Assisted
          </span>
          <span className="flex h-full items-center gap-1 rounded-full bg-[#3a3a3a] px-2.5 ring-1 ring-[#8a8a8a]">
            {i("sliders-horizontal", 13)}
            Pro Editor
          </span>
        </span>
        <span className={cn("flex items-center gap-1 border-l pl-3", line)}>
          {i("square-dashed", 18)}
          {i("chevron-down", 12)}
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className={cn(
              "flex size-6 items-center justify-center rounded-[3px]",
              chosen
            )}
          >
            {i("square", 15, undefined, true)}
          </span>
          {["squares-unite", "squares-subtract", "squares-intersect"].map(
            (name) => (
              <span
                key={name}
                className="flex size-6 items-center justify-center"
              >
                {i(name, 16)}
              </span>
            )
          )}
        </span>
        <span className="flex items-center gap-1.5">
          Feather
          <span className={field}>0 px</span>
        </span>
        <span className="flex items-center gap-1.5">
          Style
          <span className={cn(field, "gap-4")}>
            Normal
            {i("chevron-down", 12)}
          </span>
        </span>
        <span className="flex h-6 items-center rounded-[3px] border border-[#8a8a8a] px-2.5 max-[90rem]:hidden">
          Select and Mask...
        </span>
        <span className="ml-auto flex items-center gap-3.5">
          <span className="flex h-6.5 items-center rounded-full bg-[#1473e6] px-3.5 text-[12px] font-semibold text-white">
            Share
          </span>
          {["bell", "search", "lightbulb"].map((name) => (
            <span key={name}>{i(name, 17)}</span>
          ))}
        </span>
      </div>

      <div className="flex h-142 min-[90rem]:h-170">
        <div className={cn("w-17 shrink-0 border-r px-1.5 pt-2.5", line)}>
          <div className="grid grid-cols-2 justify-items-center gap-y-1 min-[90rem]:gap-y-2">
            {PS_TOOLS.flat().map((name) => (
              <span
                key={name}
                className={cn(
                  "flex size-7 items-center justify-center rounded-[3px]",
                  name === "square-dashed" && chosen
                )}
              >
                {i(name, 17, undefined, PS_SOLID.has(name))}
              </span>
            ))}
            <span className="flex size-7 items-center justify-center">
              {i("more-horizontal", 17)}
            </span>
          </div>
          <span className="relative mx-auto mt-1.5 block h-10 w-11">
            <span className="absolute right-1 bottom-0 size-6 border border-[#2c2c2c] bg-white outline outline-white/50" />
            <span className="absolute top-0 left-1 size-6 border border-[#2c2c2c] bg-[#d9692f] outline outline-white/60" />
            {i("arrow-left-right", 11, "absolute top-0 -right-0.5")}
          </span>
          <div className="mt-2.5 flex justify-around">
            {i("circle-square-dashed", 17)}
            {i("scan", 17)}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col bg-[#282828]">
          <div className="flex h-7.5 shrink-0 bg-[#424242] text-[11px] whitespace-nowrap text-[#b5b5b5]">
            <span
              className={cn(tab, "gap-2 bg-[#535353] font-semibold text-white")}
            >
              {i("x", 12)}
              first-light.psd @ 66.7% (Warm hills, RGB/8) *
            </span>
            <span className={cn(tab, "gap-2 max-[90rem]:hidden")}>
              {i("x", 12)}
              loch.jpg @ 50% (RGB/8)
            </span>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <div className="relative aspect-16/10 w-[92%] overflow-hidden shadow-[0_4px_18px_rgb(0_0_0/0.5)]">
              {photo}
              <span className="absolute inset-x-0 top-[6%] text-center text-[58px] leading-none font-black tracking-[-0.05em] text-white min-[90rem]:text-[82px]">
                FIRST LIGHT
              </span>
            </div>
            <div className="absolute bottom-[11%] left-1/2 flex h-10 -translate-x-1/2 items-center gap-1 rounded-lg border border-[#3a3a3a] bg-[#535353] px-1.5 whitespace-nowrap shadow-[0_4px_14px_rgb(0_0_0/0.45)]">
              {i("grip-vertical", 15, "opacity-60")}
              {(
                [
                  ["sparkles", "Prompt to edit"],
                  ["image", "Remove background"],
                  ["palette", "Adjust colors"],
                ] as const
              ).map(([icon, label]) => (
                <span
                  key={label}
                  className="flex h-7 items-center gap-1.5 rounded-md border border-[#6f6f6f] bg-[#484848] px-2.5"
                >
                  {i(icon, 15)}
                  {label}
                </span>
              ))}
              {["user", "vector-square", "image-plus"].map((name) => (
                <span
                  key={name}
                  className="flex size-7 items-center justify-center"
                >
                  {i(name, 16)}
                </span>
              ))}
              {i("more-horizontal", 16, "mx-1")}
            </div>
          </div>
          <div className="flex h-6 shrink-0 items-center gap-6 bg-[#535353] px-3 text-[10.5px]">
            66.67%
            <span className="flex items-center gap-2 opacity-75">
              2400 px x 1500 px (300 ppi)
              {i("chevron-right", 11)}
            </span>
          </div>
        </div>

        <div
          className={cn(
            "flex w-60 shrink-0 flex-col border-l min-[90rem]:w-68",
            line
          )}
        >
          <div className="flex bg-[#424242] text-[#b5b5b5]">
            <span className={cn(tab, "bg-[#535353] font-semibold text-white")}>
              Properties
            </span>
            <span className={tab}>Adjustments</span>
            <span className="ml-auto self-center pr-2">{i("menu", 14)}</span>
          </div>
          <div className="space-y-2.5 p-3">
            <span className="flex items-center gap-2 font-semibold">
              {i("image", 15)}
              Pixel Layer
            </span>
            <span className="flex items-center gap-1 text-[#c9c9c9]">
              {i("chevron-down", 12)}
              Transform
            </span>
            <div className="grid grid-cols-[1.25rem_1fr_1fr] items-center gap-x-2 gap-y-1.5">
              <span className="row-span-2">{i("link", 15)}</span>
              {["W  2400 px", "X  0 px", "H  1500 px", "Y  0 px"].map(
                (size) => (
                  <span key={size} className={cn(field, "whitespace-pre")}>
                    {size}
                  </span>
                )
              )}
            </div>
            <span className="flex items-center gap-2">
              {i("angle", 15)}
              <span className={cn(field, "w-20")}>0.00°</span>
              <span className="ml-auto flex gap-3">
                {i("flip-horizontal", 16)}
                {i("flip-vertical", 16)}
              </span>
            </span>
            <span className="flex items-center gap-1 text-[#c9c9c9] max-[90rem]:hidden">
              {i("chevron-down", 12)}
              Align and Distribute
            </span>
            <span className="flex justify-between px-1 max-[90rem]:hidden">
              {[
                "align-start-vertical",
                "align-center-vertical",
                "align-end-vertical",
                "align-start-horizontal",
                "align-center-horizontal",
                "align-end-horizontal",
              ].map((name) => (
                <span key={name}>{i(name, 17)}</span>
              ))}
            </span>
          </div>

          <div className="flex bg-[#424242] text-[#b5b5b5]">
            <span className={cn(tab, "bg-[#535353] font-semibold text-white")}>
              Layers
            </span>
            <span className={tab}>Channels</span>
            <span className={tab}>Paths</span>
          </div>
          <div className={cn("space-y-1.5 border-b p-2", line)}>
            <span className="flex items-center gap-2">
              <span className={cn(field, "flex-1 gap-1")}>
                {i("search", 12)}
                Kind
              </span>
              {["image", "circle-half", "type", "shapes"].map((name) => (
                <span key={name}>{i(name, 14)}</span>
              ))}
            </span>
            <span className="flex items-center justify-between">
              <span className={cn(field, "w-24 justify-between")}>
                Normal
                {i("chevron-down", 12)}
              </span>
              <span className="flex items-center gap-1.5">
                Opacity <span className={field}>100%</span>
              </span>
            </span>
            <span className="flex items-center gap-2">
              Lock:
              {["grid-2x2", "brush", "move", "lock"].map((name) => (
                <span key={name}>{i(name, 13)}</span>
              ))}
              <span className="ml-auto flex items-center gap-1.5">
                Fill <span className={field}>100%</span>
              </span>
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            {PS_LAYERS.map((layer) => (
              <div
                key={layer.name}
                className={cn(
                  "flex h-10 items-center gap-2 border-b px-2",
                  line,
                  layer.on && "bg-[#6d6d6d]"
                )}
              >
                <span className="w-4">
                  {!layer.off && i("eye", 15, undefined, true)}
                </span>
                <span
                  className={cn(
                    "flex h-7 w-9 shrink-0 items-center justify-center overflow-hidden outline outline-black/40",
                    layer.icon &&
                      (layer.mask ? "bg-[#6b6b6b]" : "bg-white text-black")
                  )}
                >
                  {layer.icon ? i(layer.icon, 16) : photo}
                </span>
                {layer.mask && (
                  <>
                    {i("link", 11, "-mx-1 shrink-0 opacity-70")}
                    <span
                      className={cn(
                        "h-7 w-9 shrink-0 outline outline-black/40",
                        layer.mask
                      )}
                    />
                  </>
                )}
                <span className={cn("truncate", layer.lock && "italic")}>
                  {layer.name}
                </span>
                {layer.lock && i("lock", 13, "ml-auto")}
              </div>
            ))}
          </div>
          <div
            className={cn(
              "flex h-8 shrink-0 items-center justify-around border-t px-2",
              line
            )}
          >
            {[
              "link",
              "function",
              "layer-mask",
              "circle-half",
              "folder",
              "square-plus",
              "bin",
            ].map((name) => (
              <span key={name}>{i(name, 15)}</span>
            ))}
          </div>
        </div>
      </div>
    </AppWindow>
  )
}

export const PHOTOSHOP: AppScene = {
  alt: "A photo of a loch at dawn open in Photoshop, with its tools and layers",
  draw: photoshop,
}
