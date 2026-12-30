import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // Disabled state is a real surface, not `opacity-50`. Halving the opacity of
  // a gold button left pale gold with washed-out navy text on white — under
  // 3:1, and the "Next Step" button on /contact looked like a rendering bug
  // rather than a disabled control. A muted surface with muted-foreground text
  // stays legible and still reads as unavailable.
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:border-transparent disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        // `outline` must NOT declare a background. It used to set
        // `bg-background` (cream), which is emitted after the `bg-*` utility a
        // caller passes via className, so it silently won the cascade. Every
        // `variant="outline"` CTA on a navy section that passed `bg-white/5
        // text-white` therefore rendered white text on cream — invisible.
        // Leaving the surface transparent lets the caller's bg-* apply, and on
        // light sections transparent reads as the surrounding cream/white.
        // `hover:text-accent-foreground` is also gone: it forced dark navy text
        // on hover, so a dark-section CTA that only overrode `hover:bg-*` went
        // invisible the moment the pointer touched it. Text colour is now the
        // caller's (ink on light sections, white on navy).
        outline: "border border-input bg-transparent hover:bg-accent",
        // For outline buttons placed on the fixed navy sections. Uses explicit
        // translucent-white surfaces so it can never inherit the light
        // `bg-background` token, and a transparent ring offset so the focus ring
        // stays visible against navy instead of drawing a cream halo.
        "dark-outline":
          "border-white/25 bg-white/5 text-white backdrop-blur-md hover:bg-white/10 hover:text-white hover:border-white/40 focus-visible:ring-primary focus-visible:ring-offset-transparent",
        // For buttons placed on navy/dark sections. `outline` sets bg-background
        // (cream), which wins over a bg-* utility passed via className and leaves
        // white text on a near-white surface. This variant owns its surface so
        // callers never have to fight the cascade.
        onDark:
          "border border-white/25 bg-white/5 text-white backdrop-blur-md hover:bg-white/15 hover:text-white hover:border-white/40 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        // 44x44 — WCAG 2.2 target size (minimum) is 24px, but 44px is the
        // usability target for icon-only controls. h-10/w-10 (40px) was under
        // it and is what the mobile menu, theme toggle and save buttons used.
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
