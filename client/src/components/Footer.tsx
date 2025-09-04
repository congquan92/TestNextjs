import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Facebook, Github, Twitter } from "lucide-react";


const Footer = () => {
  return (
    <footer className="border-t bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Logo */}
          <a
            href="https://www.shadcnblocks.com"
            className="flex items-center gap-2"
          >
            <img
              src="https://shadcnblocks.com/images/block/logos/shadcnblockscom-icon.svg"
              className="h-8"
              alt="Shadcnblocks Logo"
            />
            <span className="text-lg font-semibold tracking-tighter">
              Shadcnblocks
            </span>
          </a>

          {/* Links */}
          <nav className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white">
              About
            </a>
            <a href="#" className="hover:text-white">
              Contact
            </a>
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
          </nav>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">
               <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="hover:text-white">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="hover:text-white">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Shadcnblocks. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
