import * as React from "react";
import { cn } from "@/lib/utils";

const Button = React.forwardRef(({ className, children, ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium shadow-sm transition-all bg-[#C9B6FF] hover:bg-[#b59dfc] dark:bg-[#9c83ff] dark:hover:bg-[#8d74f3] text-black dark:text-white",
      className
    )}
    {...props}
  >
    {children}
  </button>
));

Button.displayName = "Button";
export { Button };
