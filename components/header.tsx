"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone, Mail } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const productCategories = [
    {
      title: "Pipes and Tubes",
      items: [
        "Stainless Steel Pipes and Tubes",
        "Duplex / Super Duplex Steel Pipes",
        "Carbon Steel Pipes and Tubes",
        "Alloy Steel Pipes and Tubes",
        "Nickel Alloy Pipes and Tubes",
        "Monel Pipes and Tubes",
        "Hastelloy Pipes and Tubes",
        "Inconel Pipes and Tubes",
        "Incoloy Pipes and Tubes",
        "Titanium Pipes and Tubes",
      ],
    },
    {
      title: "Sheets and Plates",
      items: [
        "Stainless Steel Sheets and Plates",
        "Duplex / Super Duplex Steel Sheets",
        "Carbon Steel Sheets and Plates",
        "Alloy Steel Sheets and Plates",
        "Nickel Alloy Sheets and Plates",
        "Monel Sheets and Plates",
        "Hastelloy Sheets and Plates",
        "Inconel Sheets and Plates",
      ],
    },
    {
      title: "Pipe Fittings",
      items: [
        "Stainless Steel Pipe Fittings",
        "Duplex / Super Duplex Steel Fittings",
        "Carbon Steel Pipe Fittings",
        "Alloy Steel Pipe Fittings",
        "Nickel Alloy Pipe Fittings",
        "Monel Pipe Fittings",
        "Hastelloy Pipe Fittings",
        "Inconel Pipe Fittings",
      ],
    },
    {
      title: "Flanges",
      items: [
        "Stainless Steel Flanges",
        "Duplex / Super Duplex Steel Flanges",
        "Carbon Steel Flanges",
        "Alloy Steel Flanges",
        "Nickel Alloy Flanges",
        "Monel Flanges",
        "Hastelloy Flanges",
        "Inconel Flanges",
      ],
    },
    {
      title: "Other Products",
      items: [
        "Round Bars & Rods",
        "Fasteners",
        "Wire Mesh / Wire Netting",
        "Forged Fittings",
        "Precision Fittings",
        "Gaskets",
        "Dairy Fittings",
        "Valves",
      ],
    },
  ]

  const materials = [
    "Stainless Steel",
    "Duplex / Super Duplex Steel",
    "Carbon Steel",
    "Alloy Steel",
    "Nickel Alloy",
    "Monel",
    "Hastelloy",
    "Inconel",
    "Incoloy",
    "Titanium",
  ]

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-800 text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@dhanvikaglobal.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+91 9256613380</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Stainless Steel Supplier in Mumbai,India</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/images/dhanvika-global-logo.png"
                alt="Dhanvika Global"
                width={280}
                height={80}
                className="h-14 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <NavigationMenu className="hidden lg:flex">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                    >
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/about"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                    >
                      About Us
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[800px] grid-cols-5 p-4 gap-4">
                      {productCategories.map((category, index) => (
                        <div key={index} className="space-y-2">
                          <h4 className="font-semibold text-sm text-blue-900 border-b border-gray-200 pb-1">
                            {category.title}
                          </h4>
                          <div className="space-y-1">
                            {category.items.slice(0, 6).map((item, itemIndex) => (
                              <NavigationMenuLink key={itemIndex} asChild>
                                <Link
                                  href={`/products/${item.toLowerCase().replace(/\s+/g, "-").replace(/[/]/g, "-")}`}
                                  className="block text-xs text-gray-600 hover:text-blue-600 hover:underline py-1"
                                >
                                  {item}
                                </Link>
                              </NavigationMenuLink>
                            ))}
                            {category.items.length > 6 && (
                              <Link
                                href={`/products/${category.title.toLowerCase().replace(/\s+/g, "-")}`}
                                className="text-xs text-blue-600 hover:underline"
                              >
                                View All →
                              </Link>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Materials</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[400px] grid-cols-2 p-4 gap-2">
                      {materials.map((material, index) => (
                        <NavigationMenuLink key={index} asChild>
                          <Link
                            href={`/materials/${material.toLowerCase().replace(/\s+/g, "-").replace(/[/]/g, "-")}`}
                            className="block text-sm text-gray-600 hover:text-blue-600 hover:underline py-2 px-2 rounded hover:bg-gray-50"
                          >
                            {material}
                          </Link>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/industries"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                    >
                      Industries
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/quality"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                    >
                      Quality
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/blog"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                    >
                      Blog
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/contact"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                    >
                      Contact
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <a href="https://wa.me/919256613380" target="_blank" rel="noopener noreferrer">
                <Button className="bg-red-600 hover:bg-red-700">Request Quote</Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <div className="flex flex-col space-y-4 mt-8">
                  <Link href="/" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                    Home
                  </Link>
                  <Link href="/about" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                    About Us
                  </Link>
                  <div className="space-y-2">
                    <div className="text-lg font-semibold">Products</div>
                    <div className="pl-4 space-y-1">
                      {productCategories.map((category, index) => (
                        <div key={index}>
                          <Link
                            href={`/products/${category.title.toLowerCase().replace(/\s+/g, "-")}`}
                            className="block text-blue-600 font-medium py-1"
                            onClick={() => setIsOpen(false)}
                          >
                            {category.title}
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link href="/industries" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                    Industries
                  </Link>
                  <Link href="/quality" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                    Quality
                  </Link>
                  <Link href="/blog" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                    Blog
                  </Link>
                  <Link href="/contact" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                    Contact
                  </Link>
                  <a href="https://wa.me/919256613380" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-red-600 hover:bg-red-700 mt-4">Request Quote</Button>
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}
