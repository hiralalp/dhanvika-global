import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download } from "lucide-react"

export default function RoundBarsRodsPage() {
  const barCategories = [
    {
      title: "Stainless Steel Round Bars",
      description: "High-quality stainless steel round bars in various grades for machining and fabrication.",
      image: "/round-bars-and-rods/ss-304-round-bars.jpg",
      href: "/products/stainless-steel-round-bars",
      grades: ["SS 304/304L", "SS 316/316L", "SS 321", "SS 347", "SS 904L"],
      conditions: ["Hot Rolled", "Cold Drawn", "Bright Annealed", "Peeled"],
      applications: ["Machining", "Fasteners", "Shafts", "Automotive Parts"],
    },
    {
      title: "Duplex Steel Round Bars",
      description: "Superior strength and corrosion resistance for demanding applications.",
      image: "/round-bars-and-rods/duplex-super-duplex-rod-img.jpg",
      href: "/products/duplex-steel-round-bars",
      grades: ["UNS S32205", "UNS S32750", "UNS S32760", "UNS S32950"],
      conditions: ["Hot Rolled", "Solution Annealed", "Cold Drawn"],
      applications: ["Offshore", "Oil & Gas", "Chemical Processing", "Marine"],
    },
    {
      title: "Carbon Steel Round Bars",
      description: "Cost-effective carbon steel bars for general engineering and structural applications.",
      image: "/round-bars-and-rods/carbon-steel-rod-img.jpg",
      href: "/products/carbon-steel-round-bars",
      grades: ["AISI 1018", "AISI 1045", "AISI 4140", "AISI 8620"],
      conditions: ["Hot Rolled", "Cold Drawn", "Normalized", "Annealed"],
      applications: ["General Engineering", "Automotive", "Construction", "Machinery"],
    },
    {
      title: "Alloy Steel Round Bars",
      description: "High-strength alloy steel bars for demanding mechanical applications.",
      image: "/round-bars-and-rods/alloy-steel-round-bar.jpg",
      href: "/products/alloy-steel-round-bars",
      grades: ["AISI 4140", "AISI 4340", "AISI 8620", "AISI 9310"],
      conditions: ["Hot Rolled", "Cold Drawn", "Quenched & Tempered", "Normalized"],
      applications: ["Aerospace", "Automotive", "Heavy Machinery", "Tool Making"],
    },
    {
      title: "Nickel Alloy Round Bars",
      description: "Exceptional corrosion resistance for extreme chemical environments.",
      image: "/round-bars-and-rods/nickel-rod-image.jpg",
      href: "/products/nickel-alloy-round-bars",
      grades: ["Nickel 200", "Nickel 201", "Alloy 400", "Alloy 600"],
      conditions: ["Hot Rolled", "Cold Drawn", "Solution Annealed"],
      applications: ["Chemical Processing", "Marine", "Aerospace", "Nuclear"],
    },
    {
      title: "Titanium Round Bars",
      description: "Lightweight with excellent corrosion resistance and biocompatibility.",
      image: "/round-bars-and-rods/inconel-rod-img.jpg",
      href: "/products/titanium-round-bars",
      grades: ["Grade 1", "Grade 2", "Grade 5", "Grade 7"],
      conditions: ["Hot Rolled", "Cold Drawn", "Annealed"],
      applications: ["Aerospace", "Medical", "Chemical Processing", "Marine"],
    },
  ]

  const mechanicalProperties = [
    {
      material: "SS 304",
      tensile: "515 MPa",
      yield: "205 MPa",
      elongation: "40%",
      hardness: "201 HB",
    },
    {
      material: "SS 316",
      tensile: "515 MPa",
      yield: "205 MPa",
      elongation: "40%",
      hardness: "217 HB",
    },
    {
      material: "Duplex 2205",
      tensile: "620 MPa",
      yield: "450 MPa",
      elongation: "25%",
      hardness: "290 HB",
    },
    {
      material: "AISI 1045",
      tensile: "625 MPa",
      yield: "415 MPa",
      elongation: "16%",
      hardness: "179 HB",
    },
    {
      material: "AISI 4140",
      tensile: "1020 MPa",
      yield: "655 MPa",
      elongation: "18%",
      hardness: "302 HB",
    },
    {
      material: "Titanium Gr.2",
      tensile: "345 MPa",
      yield: "275 MPa",
      elongation: "20%",
      hardness: "215 HB",
    },
  ]

  const sizeRanges = [
    { category: "Small Diameter", range: "3mm - 25mm", tolerance: "h9", surface: "Bright/Peeled" },
    { category: "Medium Diameter", range: "25mm - 100mm", tolerance: "h11", surface: "Hot Rolled/Cold Drawn" },
    { category: "Large Diameter", range: "100mm - 500mm", tolerance: "h11", surface: "Hot Rolled/Turned" },
    { category: "Extra Large", range: "500mm - 1000mm", tolerance: "h12", surface: "Hot Rolled/Rough Turned" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Round Bars & Rods</h1>
            <p className="text-xl text-blue-100">
              Precision round bars and rods in stainless steel, carbon steel, alloy steel, and specialty materials for
              machining, fabrication, and manufacturing applications.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Quality Round Bars & Rods</h2>
              <p className="text-lg text-gray-700 mb-6">
                Dhanvika Global supplies high-quality round bars and rods manufactured to international standards
                including ASTM, AISI, DIN, and JIS specifications. Our products are available in various conditions
                including hot rolled, cold drawn, bright annealed, and peeled finish.
              </p>
              <p className="text-gray-700 mb-6">
                From small diameter precision rods for instrumentation to large diameter bars for heavy machinery, we
                offer comprehensive solutions with tight dimensional tolerances and excellent surface finish. All
                products come with complete material test certificates and traceability documentation.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Tight Tolerances</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Multiple Surface Finishes</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Custom Lengths Available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Complete Documentation</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/round-bars-and-rods/inconel-rod-img.jpg"
                alt="Round bars and rods collection"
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
            <h2 className="text-3xl font-bold mb-4">Bar & Rod Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of round bars and rods in various materials and conditions
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {barCategories.map((category, index) => (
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
                      <h4 className="font-medium text-sm mb-2">Conditions:</h4>
                      <div className="space-y-1">
                        {category.conditions.slice(0, 3).map((condition, conditionIndex) => (
                          <div key={conditionIndex} className="text-xs text-gray-500">
                            • {condition}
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

      {/* Technical Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="properties" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="properties">Mechanical Properties</TabsTrigger>
              <TabsTrigger value="sizes">Size Ranges</TabsTrigger>
              <TabsTrigger value="standards">Standards</TabsTrigger>
            </TabsList>

            <TabsContent value="properties" className="mt-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-3 text-left">Material</th>
                      <th className="border border-gray-300 p-3 text-left">Tensile Strength</th>
                      <th className="border border-gray-300 p-3 text-left">Yield Strength</th>
                      <th className="border border-gray-300 p-3 text-left">Elongation</th>
                      <th className="border border-gray-300 p-3 text-left">Hardness</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mechanicalProperties.map((prop, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                        <td className="border border-gray-300 p-3 font-medium">{prop.material}</td>
                        <td className="border border-gray-300 p-3">{prop.tensile}</td>
                        <td className="border border-gray-300 p-3">{prop.yield}</td>
                        <td className="border border-gray-300 p-3">{prop.elongation}</td>
                        <td className="border border-gray-300 p-3">{prop.hardness}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="sizes" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Size Categories</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-3 text-left">Category</th>
                          <th className="border border-gray-300 p-3 text-left">Diameter Range</th>
                          <th className="border border-gray-300 p-3 text-left">Tolerance</th>
                          <th className="border border-gray-300 p-3 text-left">Surface</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sizeRanges.map((size, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                            <td className="border border-gray-300 p-3 font-medium">{size.category}</td>
                            <td className="border border-gray-300 p-3">{size.range}</td>
                            <td className="border border-gray-300 p-3">{size.tolerance}</td>
                            <td className="border border-gray-300 p-3">{size.surface}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Standard Lengths</h3>
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Standard Lengths</h4>
                      <div className="text-sm text-blue-700 space-y-1">
                        <div>• 3 meters (10 feet)</div>
                        <div>• 6 meters (20 feet)</div>
                        <div>• 12 meters (40 feet)</div>
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Custom Lengths</h4>
                      <div className="text-sm text-green-700">
                        Custom cutting and sizing services available as per customer requirements up to 12 meters
                      </div>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-yellow-900 mb-2">Tolerance Classes</h4>
                      <div className="text-sm text-yellow-700 space-y-1">
                        <div>• h9: ±0.025mm (Precision)</div>
                        <div>• h11: ±0.1mm (Standard)</div>
                        <div>• h12: ±0.2mm (Commercial)</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="standards" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">International Standards</h3>
                  <div className="space-y-3">
                    {[
                      "ASTM A276 - Stainless Steel Bars and Shapes",
                      "ASTM A479 - Stainless Steel Bars for Boiler and Pressure Vessel",
                      "ASTM A564 - Hot-Rolled and Cold-Finished Age-Hardening Stainless Steel Bars",
                      "ASTM A582 - Free-Machining Stainless Steel Bars",
                      "ASTM A705 - Age-Hardening Stainless Steel Bars",
                      "DIN 1013 - Hot Rolled Round Steel Bars",
                      "JIS G4303 - Stainless Steel Bars",
                      "EN 10088 - Stainless Steel Bars",
                    ].map((standard, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{standard}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Quality Features</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Dimensional Accuracy: ±0.1mm</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Surface Finish: Ra ≤ 1.6μm</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Straightness: ≤ 1mm/m</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Material Certification: EN 10204 3.1</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Ultrasonic Testing Available</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Third Party Inspection</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Round Bars & Rods?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, custom sizes, and pricing for our complete round bars and rods
            range.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Request Quote
            </Button>
            <Button size="lg" variant="outline" className="border-white text-blue-900 hover:bg-white hover:text-blue-900">
              Technical Support
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
