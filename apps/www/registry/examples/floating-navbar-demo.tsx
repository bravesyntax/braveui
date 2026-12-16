import { Home, Layers, Mail, User } from "lucide-react";
import { FloatingNavbar } from "@/registry/brave/floating-navbar";

export default function FloatingNavbarDemo() {
  return (
    <div className="relative h-72 w-full">
      <FloatingNavbar
        alwaysVisible
        className="absolute top-6"
        items={[
          { name: "Home", href: "#", icon: <Home className="size-4" /> },
          { name: "Work", href: "#", icon: <Layers className="size-4" /> },
          { name: "About", href: "#", icon: <User className="size-4" /> },
          { name: "Contact", href: "#", icon: <Mail className="size-4" /> },
        ]}
        action={
          <a href="#" className="rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background">
            Get a quote
          </a>
        }
      />
      <p className="absolute inset-x-0 bottom-10 text-center text-sm text-muted-foreground">
        On a real page it hides while scrolling down and returns when scrolling up.
      </p>
    </div>
  );
}
