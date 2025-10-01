import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ProductsPage() {
  const productCategories = [
    {
      title: "Pipes and Tubes",
      description:
        "Comprehensive range of stainless steel, carbon steel, alloy steel, and specialty pipes in various grades and sizes.",
      image: "/pipes-and-tubes/hastelloy-c276-c22-b2-Pipes.jpg",
      href: "/products/pipes-and-tubes",
      products: ["SS 304L Pipes", "SS 316Ti Pipes", "Duplex Steel Pipes", "Inconel Pipes", "Hastelloy Pipes"],
    },
    {
      title: "Sheets and Plates",
      description:
        "High-quality sheets and plates in various thicknesses, finishes, and materials for diverse applications.",
      image: "/sheets-and-plates/monel-sheet.jpg",
      href: "/products/sheets-and-plates",
      products: ["Stainless Steel Sheets", "Carbon Steel Plates", "Alloy Steel Plates", "Duplex Steel Sheets"],
    },
    {
      title: "Pipe Fittings",
      description:
        "Buttweld fittings including elbows, tees, reducers, and caps in various materials and specifications.",
      image: "/pipe-fittings/monel-pipe-fittings.jpg",
      href: "/products/pipe-fittings",
      products: ["Stainless Steel Fittings", "Alloy Steel Fittings", "Nickel Alloy Fittings", "Forged Fittings"],
    },
    {
      title: "Flanges",
      description:
        "Complete range of flanges in stainless steel, carbon steel, and specialty alloys meeting international standards.",
      image: "/flanges/ss-flanges.jpg",
      href: "/products/flanges",
      products: ["Weld Neck Flanges", "Slip-On Flanges", "Blind Flanges", "Socket Weld Flanges"],
    },
    {
      title: "Round Bars & Rods",
      description:
        "Precision round bars and rods in various diameters, lengths, and materials for machining applications.",
      image: "/round-bars-and-rods/hastelloy-rod-image.jpg",
      href: "/products/round-bars-rods",
      products: ["Stainless Steel Bars", "Carbon Steel Rods", "Alloy Steel Bars", "Nickel Alloy Rods"],
    },
    {
      title: "Fasteners",
      description: "Comprehensive range of bolts, nuts, screws, and washers in various materials and specifications.",
      image: "/fastners/nickel-alloy-fasteners.jpg",
      href: "/products/fasteners",
      products: ["Stainless Steel Bolts", "Alloy Steel Fasteners", "Duplex Steel Bolts", "Specialty Fasteners"],
    },
    {
      title: "Forged Fittings",
      description: "Socket-weld and threaded fittings manufactured to the highest quality standards.",
      image: "/product/stainless-steel-forged-fittings.jpg",
      href: "/products/forged-fittings",
      products: ["Socket Weld Fittings", "Threaded Fittings", "Coupling", "Union"],
    },
    {
      title: "Wire Mesh",
      description: "Stainless steel and specialty alloy wire mesh for filtration and industrial applications.",
      image: "/product/ss-304-wire-mesh-netting-wire.jpg",
      href: "/products/wire-mesh",
      products: ["SS Wire Mesh", "Duplex Wire Mesh", "Inconel Wire Mesh", "Monel Wire Mesh"],
    },
    {
      title: "Precision Fittings",
      description:
        "High-precision instrumentation fittings for critical applications in oil & gas and chemical industries.",
      image: "/product/ss-precision-fittings.jpg",
      href: "/products/precision-fittings",
      products: ["Compression Fittings", "Ferrule Fittings", "Tube Fittings", "Instrumentation Valves"],
    },
    {
      title: "Gaskets",
      description: "Industrial gaskets in various materials for sealing applications across industries.",
      image: "/product/gasket-image.jpg",
      href: "/products/gaskets",
      products: ["Spiral Wound Gaskets", "Ring Gaskets", "CAF Gaskets", "PTFE Gaskets"],
    },
    {
      title: "Dairy Fittings",
      description: "Sanitary fittings for food, dairy, and pharmaceutical industries with hygienic finish.",
      image: "/product/ss-dairy-elbow.jpg",
      href: "/products/dairy-fittings",
      products: ["Tri-Clamp Fittings", "Sanitary Unions", "Butterfly Valves", "Check Valves"],
    },
    {
      title: "Valves",
      description:
        "Industrial valves in various types and materials for different pressure and temperature applications.",
      image: "/product/steel-gate-valves.jpg",
      href: "/products/valves",
      products: ["Ball Valves", "Gate Valves", "Globe Valves", "Check Valves"],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Products</h1>
            <p className="text-xl text-blue-100">
              Comprehensive range of high-quality steel products for various industrial applications
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Product Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our extensive range of steel products designed to meet the demanding requirements of various
              industries worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{category.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{category.description}</p>

                    <div className="space-y-1 mb-4">
                      {category.products.slice(0, 4).map((product, productIndex) => (
                        <div key={productIndex} className="text-xs text-gray-500">
                          • {product}
                        </div>
                      ))}
                    </div>

                    <Link href={category.href}>
                      <Button variant="outline" className="w-full">
                        View Products
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Materials We Work With</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We supply products in a wide range of materials to meet specific application requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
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
              "Copper Nickel",
              "Alloy 20",
            ].map((material, index) => (
              <Link key={index} href={`/materials/${material.toLowerCase().replace(/\s+/g, "-").replace(/[/]/g, "-")}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold text-blue-900">{material}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Can't find what you're looking for? Contact us for custom products and specifications.
          </p>
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            Request Custom Quote
          </Button>
        </div>
      </section>
    </div>
  )
}
