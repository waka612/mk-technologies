import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const ctaVariants = cva(
  "cta-motion relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[transform,box-shadow,background-color,border-color] duration-300 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "gloss bg-primary text-primary-foreground shadow-glow hover:bg-primary-glow",
        glass: "glass text-foreground hover:border-primary-glow/60 hover:bg-primary/10",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-sm sm:text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type CtaProps = AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof ctaVariants>;

export function Cta({ className, variant, size, ...props }: CtaProps) {
  return <a className={cn(ctaVariants({ variant, size }), className)} {...props} />;
}
