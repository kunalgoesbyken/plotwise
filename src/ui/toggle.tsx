import { cva } from "class-variance-authority"

const OUTLINE =
  "border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground"

const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none hover:bg-muted hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        outline: OUTLINE,
        solid: `${OUTLINE} data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background`,
      },
      size: {
        default: "h-11 min-w-11 px-2 lg:h-9 lg:min-w-9",
        sm: "h-11 min-w-11 px-1.5 lg:h-8 lg:min-w-8",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  }
)

export { toggleVariants }
