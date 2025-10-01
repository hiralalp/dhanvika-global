import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Thermometer, Shield, Zap, Droplets } from "lucide-react"

export default function MaterialsPage() {
  const materials = [
    {
      title: "Stainless Steel",
      description:
        "Versatile corrosion-resistant steel with excellent mechanical properties and wide application range.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/stainless-steel",
      grades: ["304/304L", "316/316L", "321", "347", "904L"],
      properties: ["Corrosion Resistant", "High Strength", "Easy to Fabricate", "Hygienic"],
      applications: ["Food Processing", "Chemical", "Architecture", "Medical"],
      icon: Shield,
    },
    {
      title: "Duplex / Super Duplex Steel",
      description:
        "High-strength steel with superior corrosion resistance, combining austenitic and ferritic structures.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/duplex-super-duplex-steel",
      grades: ["UNS S32205", "UNS S32750", "UNS S32760", "UNS S32950"],
      properties: ["High Strength", "Excellent Corrosion Resistance", "Good Weldability", "Stress Corrosion Resistant"],
      applications: ["Offshore", "Chemical Processing", "Pulp & Paper", "Desalination"],
      icon: Zap,
    },
    {
      title: "Carbon Steel",
      description: "Cost-effective steel for general engineering applications with good strength and machinability.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/carbon-steel",
      grades: ["ASTM A106", "ASTM A53", "API 5L", "ASTM A333"],
      properties: ["High Strength", "Good Machinability", "Cost Effective", "Weldable"],
      applications: ["Construction", "Power Plants", "General Engineering", "Structural"],
      icon: Shield,
    },
    {
      title: "Alloy Steel",
      description: "High-performance steel for elevated temperature and pressure applications.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/alloy-steel",
      grades: ["P11", "P22", "P91", "P92"],
      properties: ["High Temperature Strength", "Creep Resistant", "Good Toughness", "Oxidation Resistant"],
      applications: ["Power Generation", "Petrochemical", "High Temperature Service", "Pressure Vessels"],
      icon: Thermometer,
    },
    {
      title: "Nickel Alloy",
      description: "Superior corrosion resistance and high-temperature performance for extreme environments.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/nickel-alloy",
      grades: ["Nickel 200", "Nickel 201", "Alloy 400", "Alloy 600"],
      properties: ["Excellent Corrosion Resistance", "High Temperature Strength", "Good Ductility", "Non-Magnetic"],
      applications: ["Chemical Processing", "Marine", "Aerospace", "Nuclear"],
      icon: Droplets,
    },
    {
      title: "Monel",
      description: "Nickel-copper alloy with exceptional corrosion resistance in marine and chemical environments.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/monel",
      grades: ["Monel 400", "Monel K-500"],
      properties: ["Seawater Resistant", "High Strength", "Good Ductility", "Non-Sparking"],
      applications: ["Marine Hardware", "Chemical Processing", "Oil Refining", "Valve Trim"],
      icon: Droplets,
    },
    {
      title: "Hastelloy",
      description: "Outstanding resistance to corrosion and high-temperature oxidation in aggressive environments.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/hastelloy",
      grades: ["Hastelloy C-276", "Hastelloy C-22", "Hastelloy B-3", "Hastelloy X"],
      properties: [
        "Excellent Corrosion Resistance",
        "High Temperature Stability",
        "Good Fabricability",
        "Stress Corrosion Resistant",
      ],
      applications: ["Chemical Processing", "Pollution Control", "Pulp & Paper", "Flue Gas Desulfurization"],
      icon: Shield,
    },
    {
      title: "Inconel",
      description:
        "High-temperature strength and oxidation resistance for demanding aerospace and industrial applications.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/inconel",
      grades: ["Inconel 600", "Inconel 625", "Inconel 718", "Inconel X-750"],
      properties: ["High Temperature Strength", "Oxidation Resistant", "Good Fatigue Resistance", "Creep Resistant"],
      applications: ["Aerospace", "Gas Turbines", "Nuclear", "Heat Treatment"],
      icon: Thermometer,
    },
    {
      title: "Incoloy",
      description: "Excellent resistance to oxidation and carburization at high temperatures.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/incoloy",
      grades: ["Incoloy 800", "Incoloy 825", "Incoloy 800H", "Incoloy 800HT"],
      properties: ["High Temperature Resistance", "Carburization Resistant", "Good Strength", "Oxidation Resistant"],
      applications: ["Heat Treatment", "Chemical Processing", "Nuclear", "Petrochemical"],
      icon: Thermometer,
    },
    {
      title: "Titanium",
      description: "Lightweight with excellent corrosion resistance and biocompatibility for specialized applications.",
      image: "/placeholder.svg?height=300&width=400",
      href: "/materials/titanium",
      grades: ["Grade 1", "Grade 2", "Grade 5", "Grade 7"],
      properties: ["Lightweight", "Excellent Corrosion Resistance", "Biocompatible", "High Strength-to-Weight Ratio"],
      applications: ["Aerospace", "Medical", "Chemical Processing", "Marine"],
      icon: Zap,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Materials We Supply</h1>
            <p className="text-xl text-blue-100">
              Comprehensive range of high-performance materials for diverse industrial applications, from standard
              grades to exotic alloys for extreme environments.
            </p>
          </div>
        </div>
      </section>

      {/* Materials Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Material Categories</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Dhanvika Global supplies products in a wide range of materials, each selected for specific properties and
              applications. Our material expertise ensures you get the right grade for your requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {materials.map((material, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={material.image || "/placeholder.svg"}
                      alt={material.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-4 right-4">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                        <material.icon className="w-5 h-5 text-blue-600" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{material.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{material.description}</p>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Available Grades:</h4>
                      <div className="flex flex-wrap gap-1">
                        {material.grades.slice(0, 3).map((grade, gradeIndex) => (
                          <Badge key={gradeIndex} variant="outline" className="text-xs">
                            {grade}
                          </Badge>
                        ))}
                        {material.grades.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{material.grades.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Key Properties:</h4>
                      <div className="space-y-1">
                        {material.properties.slice(0, 2).map((property, propIndex) => (
                          <div key={propIndex} className="text-xs text-gray-500 flex items-center">
                            <div className="w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></div>
                            {property}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Applications:</h4>
                      <div className="space-y-1">
                        {material.applications.slice(0, 2).map((app, appIndex) => (
                          <div key={appIndex} className="text-xs text-gray-500 flex items-center">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                            {app}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link href={material.href}>
                      <Button variant="outline" className="w-full">
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Material Selection Guide */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Material Selection Guide</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the right material for your application based on operating conditions and requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <Thermometer className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">High Temperature</h3>
                <p className="text-sm text-gray-600 mb-3">For applications above 500°C</p>
                <div className="space-y-1 text-xs">
                  <div>• Inconel 625, 718</div>
                  <div>• Incoloy 800H/HT</div>
                  <div>• Alloy Steel P91/P92</div>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Droplets className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Corrosive Environment</h3>
                <p className="text-sm text-gray-600 mb-3">For aggressive chemical conditions</p>
                <div className="space-y-1 text-xs">
                  <div>• Hastelloy C-276</div>
                  <div>• Duplex 2205/2507</div>
                  <div>• SS 316L/904L</div>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Marine Environment</h3>
                <p className="text-sm text-gray-600 mb-3">For seawater applications</p>
                <div className="space-y-1 text-xs">
                  <div>• Super Duplex 2507</div>
                  <div>• Monel 400/K-500</div>
                  <div>• Titanium Grade 2</div>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Zap className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">High Strength</h3>
                <p className="text-sm text-gray-600 mb-3">For structural applications</p>
                <div className="space-y-1 text-xs">
                  <div>• Duplex 2205</div>
                  <div>• Alloy Steel</div>
                  <div>• Titanium Grade 5</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Selecting Materials?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Our material experts can help you choose the right grade for your specific application requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Consult Our Experts
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900">
              Download Material Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
