import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, FileText, Download } from "lucide-react"

export default function PipesAndTubesPage() {
  const pipeCategories = [
    {
      title: "Stainless Steel Pipes and Tubes",
      description:
        "High-quality stainless steel pipes in grades 304, 304L, 316, 316L, 321, 347, and other specialty grades.",
      image: "/pipes-and-tubes/stainless-steel-304-pipes-tubes.jpg",
      href: "/products/stainless-steel-pipes-and-tubes",
      grades: ["SS 304/304L", "SS 316/316L", "SS 321", "SS 347", "SS 904L"],
      applications: ["Chemical Processing", "Oil & Gas", "Food Industry", "Pharmaceuticals"],
    },
    {
      title: "Duplex / Super Duplex Steel Pipes",
      description: "Superior corrosion resistance and strength with duplex grades UNS S32205, S32750, S32760.",
      image: "/pipes-and-tubes/duplex-superduplex-steel-s31803-pipes-tubes.jpg",
      href: "/products/duplex-super-duplex-steel-pipes",
      grades: ["UNS S32205", "UNS S32750", "UNS S32760", "UNS S32950"],
      applications: ["Offshore", "Seawater Systems", "Chemical Plants", "Pulp & Paper"],
    },
    {
      title: "Carbon Steel Pipes and Tubes",
      description: "Reliable carbon steel pipes for general engineering and structural applications.",
      image: "/pipes-and-tubes/carbon-steel-pipes-tubes.jpg",
      href: "/products/carbon-steel-pipes-and-tubes",
      grades: ["ASTM A106", "ASTM A53", "API 5L", "ASTM A333"],
      applications: ["Power Plants", "Construction", "General Engineering", "Water Systems"],
    },
    {
      title: "Alloy Steel Pipes and Tubes",
      description: "High-temperature and pressure applications with alloy steel grades.",
      image: "/pipes-and-tubes/alloy-steel-p5-pipes.jpg?height=300&width=400",
      href: "/products/alloy-steel-pipes-and-tubes",
      grades: ["ASTM A335 P11", "ASTM A335 P22", "ASTM A335 P91", "ASTM A335 P92"],
      applications: ["Power Generation", "Petrochemical", "High Temperature Service"],
    },
    {
      title: "Nickel Alloy Pipes and Tubes",
      description: "Superior corrosion resistance for extreme environments.",
      image: "/pipes-and-tubes/nickel-alloy-200-201-Pipes.jpg?height=300&width=400",
      href: "/products/nickel-alloy-pipes-and-tubes",
      grades: ["Nickel 200", "Nickel 201", "Alloy 400", "Alloy 600"],
      applications: ["Chemical Processing", "Marine", "Aerospace", "Nuclear"],
    },
    {
      title: "Monel Pipes and Tubes",
      description: "Excellent corrosion resistance in marine and chemical environments.",
      image: "/pipes-and-tubes/monel-400-k500-Pipes.jpg?height=300&width=400",
      href: "/products/monel-pipes-and-tubes",
      grades: ["Monel 400", "Monel K-500"],
      applications: ["Marine Hardware", "Chemical Processing", "Oil Refining"],
    },
    {
      title: "Hastelloy Pipes and Tubes",
      description: "Outstanding resistance to corrosion and high-temperature oxidation.",
      image: "/pipes-and-tubes/hastelloy-c276-c22-b2-Pipes.jpg?height=300&width=400",
      href: "/products/hastelloy-pipes-and-tubes",
      grades: ["Hastelloy C-276", "Hastelloy C-22", "Hastelloy B-3"],
      applications: ["Chemical Processing", "Pollution Control", "Pulp & Paper"],
    },
    {
      title: "Inconel Pipes and Tubes",
      description: "High-temperature strength and oxidation resistance.",
      image: "/pipes-and-tubes/inconel-alloy-600-601-625-718-Pipes.jpg?height=300&width=400",
      href: "/products/inconel-pipes-and-tubes",
      grades: ["Inconel 600", "Inconel 625", "Inconel 718", "Inconel X-750"],
      applications: ["Aerospace", "Gas Turbines", "Nuclear", "Chemical Processing"],
    },
    {
      title: "Incoloy Pipes and Tubes",
      description: "Excellent resistance to oxidation and carburization at high temperatures.",
      image: "/pipes-and-tubes/inconel-alloy-600-601-625-718-Pipes.jpg?height=300&width=400",
      href: "/products/incoloy-pipes-and-tubes",
      grades: ["Incoloy 800", "Incoloy 825", "Incoloy 800H", "Incoloy 800HT"],
      applications: ["Heat Treatment", "Chemical Processing", "Nuclear", "Petrochemical"],
    },
    {
      title: "Titanium Pipes and Tubes",
      description: "Lightweight with excellent corrosion resistance and biocompatibility.",
      image: "/pipes-and-tubes/inconel-alloy-600-601-625-718-Pipes.jpg?height=300&width=400",
      href: "/products/titanium-pipes-and-tubes",
      grades: ["Grade 1", "Grade 2", "Grade 5", "Grade 7"],
      applications: ["Aerospace", "Medical", "Chemical Processing", "Marine"],
    },
  ]

  const specifications = [
    "ASTM A312/A213 for Stainless Steel",
    "ASTM A790/A789 for Duplex Steel",
    "ASTM A106/A53 for Carbon Steel",
    "ASTM A335 for Alloy Steel",
    "ASTM B161/B167 for Nickel Alloys",
    "ASME SA312/SA213 Standards",
    "DIN 17458/17456 European Standards",
    "JIS G3459/G3463 Japanese Standards",
  ]

  const sizes = [
    'Outside Diameter: 1/8" to 48" (3.17mm to 1219mm)',
    "Wall Thickness: SCH 5S to SCH XXS",
    "Length: Up to 12 meters (40 feet)",
    "Custom sizes available on request",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Pipes and Tubes</h1>
            <p className="text-xl text-blue-100">
              Comprehensive range of high-quality pipes and tubes in stainless steel, carbon steel, alloy steel, and
              specialty materials for diverse industrial applications.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Quality Pipes & Tubes</h2>
              <p className="text-lg text-gray-700 mb-6">
                Dhanvika Global offers an extensive range of pipes and tubes manufactured to international standards
                including ASTM, ASME, DIN, and JIS specifications. Our products are suitable for various applications in
                oil & gas, petrochemical, power generation, and other critical industries.
              </p>
              <p className="text-gray-700 mb-6">
                We supply seamless and welded pipes in various grades and sizes, ensuring optimal performance in
                demanding environments. All products come with complete material test certificates and traceability
                documentation.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASTM/ASME Standards</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Complete MTC Documentation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Custom Sizes Available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Global Delivery</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/pipes-and-tubes/stainless-steel-304-pipes-tubes.jpg?height=500&width=600"
                alt="Stainless steel pipes and tubes"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Product Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of pipes and tubes in various materials and specifications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pipeCategories.map((category, index) => (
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
                    <h3 className="text-lg font-semibold mb-3">{category.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{category.description}</p>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Available Grades:</h4>
                      <div className="flex flex-wrap gap-1">
                        {category.grades.slice(0, 3).map((grade, gradeIndex) => (
                          <Badge key={gradeIndex} variant="outline" className="text-xs">
                            {grade}
                          </Badge>
                        ))}
                        {category.grades.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{category.grades.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Applications:</h4>
                      <div className="space-y-1">
                        {category.applications.slice(0, 2).map((app, appIndex) => (
                          <div key={appIndex} className="text-xs text-gray-500">
                            • {app}
                          </div>
                        ))}
                      </div>
                    </div>

                    
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">Standards & Specifications</h2>
              <div className="space-y-3">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-6">Available Sizes</h2>
              <div className="space-y-3">
                {sizes.map((size, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{size}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Need Pipes & Tubes?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Contact us for detailed specifications, pricing, and availability of our pipes and tubes range.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
                asChild
              >
                <a href="/dhanvika_global_catalog.pdf" download>
                  <Download className="w-4 h-4 mr-2" />
                  Download Catalog
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
