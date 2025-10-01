import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download } from "lucide-react"

export default function SheetsAndPlatesPage() {
  const sheetCategories = [
    {
      title: "Stainless Steel Sheets and Plates",
      description:
        "High-quality stainless steel sheets and plates in various grades and finishes for diverse applications.",
      image: "/sheets-and-plates/ss-sheet-8.jpg?height=300&width=400",
      href: "/products/stainless-steel-sheets-and-plates",
      grades: ["SS 304/304L", "SS 316/316L", "SS 321", "SS 347", "SS 904L"],
      finishes: ["2B", "BA", "No.4", "HL", "Mirror"],
      applications: ["Food Processing", "Chemical", "Architecture", "Medical"],
    },
    {
      title: "Duplex Steel Sheets and Plates",
      description: "Superior strength and corrosion resistance with duplex and super duplex steel sheets.",
      image: "/sheets-and-plates/ss-sheet-8.jpg?height=300&width=400",
      href: "/products/duplex-steel-sheets-and-plates",
      grades: ["UNS S32205", "UNS S32750", "UNS S32760", "UNS S32950"],
      finishes: ["Hot Rolled", "Cold Rolled", "Pickled"],
      applications: ["Offshore", "Chemical Processing", "Pulp & Paper", "Desalination"],
    },
    {
      title: "Carbon Steel Sheets and Plates",
      description: "Cost-effective carbon steel sheets and plates for structural and general engineering applications.",
      image: "/sheets-and-plates/carbon-sheet.jpg?height=300&width=400",
      href: "/products/carbon-steel-sheets-and-plates",
      grades: ["ASTM A36", "ASTM A516", "ASTM A572", "ASTM A588"],
      finishes: ["Hot Rolled", "Cold Rolled", "Galvanized"],
      applications: ["Construction", "Shipbuilding", "Pressure Vessels", "General Engineering"],
    },
    {
      title: "Alloy Steel Sheets and Plates",
      description: "High-strength alloy steel sheets and plates for demanding applications.",
      image: "/sheets-and-plates/alloy-sheet.jpg?height=300&width=400",
      href: "/products/alloy-steel-sheets-and-plates",
      grades: ["ASTM A387", "ASTM A514", "ASTM A517", "ASTM A533"],
      finishes: ["Hot Rolled", "Normalized", "Quenched & Tempered"],
      applications: ["Pressure Vessels", "Power Generation", "Heavy Machinery", "Mining Equipment"],
    },
    {
      title: "Nickel Alloy Sheets and Plates",
      description: "Exceptional corrosion resistance for extreme chemical environments.",
      image: "/sheets-and-plates/nickel-alloy-sheet.jpg?height=300&width=400",
      href: "/products/nickel-alloy-sheets-and-plates",
      grades: ["Nickel 200", "Nickel 201", "Alloy 400", "Alloy 600"],
      finishes: ["Hot Rolled", "Cold Rolled", "Annealed"],
      applications: ["Chemical Processing", "Marine", "Aerospace", "Nuclear"],
    },
    {
      title: "Titanium Sheets and Plates",
      description: "Lightweight with excellent corrosion resistance and biocompatibility.",
      image: "/sheets-and-plates/titanium-sheet.jpg?height=300&width=400",
      href: "/products/titanium-sheets-and-plates",
      grades: ["Grade 1", "Grade 2", "Grade 5", "Grade 7"],
      finishes: ["Hot Rolled", "Cold Rolled", "Annealed"],
      applications: ["Aerospace", "Medical", "Chemical Processing", "Marine"],
    },
  ]

  const standardSizes = [
    { width: "1000mm", length: "2000mm", thickness: "0.5-100mm" },
    { width: "1219mm", length: "2438mm", thickness: "0.5-100mm" },
    { width: "1500mm", length: "3000mm", thickness: "0.5-100mm" },
    { width: "1524mm", length: "3048mm", thickness: "0.5-100mm" },
    { width: "2000mm", length: "4000mm", thickness: "0.5-100mm" },
    { width: "2000mm", length: "6000mm", thickness: "0.5-100mm" },
  ]

  const surfaceFinishes = [
    {
      finish: "2B",
      description: "Cold rolled, annealed, pickled and skin passed",
      applications: ["General purpose", "Deep drawing", "Spinning"],
    },
    {
      finish: "BA",
      description: "Bright annealed finish with high reflectivity",
      applications: ["Decorative", "Reflectors", "Kitchen equipment"],
    },
    {
      finish: "No.4",
      description: "General purpose polished finish",
      applications: ["Architectural", "Food equipment", "Chemical tanks"],
    },
    {
      finish: "HL",
      description: "Hairline finish with continuous parallel lines",
      applications: ["Architectural", "Elevator panels", "Kitchen equipment"],
    },
    {
      finish: "Mirror",
      description: "High reflectivity mirror finish",
      applications: ["Decorative", "Reflectors", "High-end applications"],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Sheets and Plates</h1>
            <p className="text-xl text-blue-100">
              High-quality sheets and plates in stainless steel, carbon steel, alloy steel, and specialty materials with
              various finishes and thicknesses for diverse industrial applications.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Quality Sheets & Plates</h2>
              <p className="text-lg text-gray-700 mb-6">
                Dhanvika Global supplies high-quality sheets and plates manufactured to international standards
                including ASTM, ASME, DIN, and JIS specifications. Our products are available in various grades, sizes,
                and surface finishes to meet specific application requirements.
              </p>
              <p className="text-gray-700 mb-6">
                From thin gauge sheets for decorative applications to heavy plates for structural use, we offer
                comprehensive solutions with complete material test certificates and traceability documentation. All
                products undergo rigorous quality control to ensure dimensional accuracy and surface quality.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Multiple Surface Finishes</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Custom Sizes Available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Precision Cut to Size</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Complete Documentation</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/sheets-and-plates/monel-sheet.jpg?height=500&width=600"
                alt="Stainless steel sheets and plates"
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
            <h2 className="text-3xl font-bold mb-4">Sheet & Plate Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of sheets and plates in various materials and specifications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sheetCategories.map((category, index) => (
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
                      <h4 className="font-medium text-sm mb-2">Surface Finishes:</h4>
                      <div className="space-y-1">
                        {category.finishes.slice(0, 3).map((finish, finishIndex) => (
                          <div key={finishIndex} className="text-xs text-gray-500">
                            • {finish}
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
          <Tabs defaultValue="sizes" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="sizes">Standard Sizes</TabsTrigger>
              <TabsTrigger value="finishes">Surface Finishes</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
            </TabsList>

            <TabsContent value="sizes" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Standard Sheet Sizes</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-3 text-left">Width</th>
                          <th className="border border-gray-300 p-3 text-left">Length</th>
                          <th className="border border-gray-300 p-3 text-left">Thickness</th>
                        </tr>
                      </thead>
                      <tbody>
                        {standardSizes.map((size, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                            <td className="border border-gray-300 p-3">{size.width}</td>
                            <td className="border border-gray-300 p-3">{size.length}</td>
                            <td className="border border-gray-300 p-3">{size.thickness}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Size Range</h3>
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Sheets</h4>
                      <div className="text-sm text-blue-700 space-y-1">
                        <div>• Thickness: 0.5mm to 6mm</div>
                        <div>• Width: Up to 2000mm</div>
                        <div>• Length: Up to 6000mm</div>
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Plates</h4>
                      <div className="text-sm text-green-700 space-y-1">
                        <div>• Thickness: 6mm to 100mm</div>
                        <div>• Width: Up to 3000mm</div>
                        <div>• Length: Up to 12000mm</div>
                      </div>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-yellow-900 mb-2">Custom Sizes</h4>
                      <div className="text-sm text-yellow-700">
                        Custom cutting and sizing services available as per customer requirements
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="finishes" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {surfaceFinishes.map((finish, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-3">{finish.finish}</h3>
                      <p className="text-gray-600 text-sm mb-4">{finish.description}</p>
                      <div>
                        <h4 className="font-medium text-sm mb-2">Applications:</h4>
                        <div className="space-y-1">
                          {finish.applications.map((app, appIndex) => (
                            <div key={appIndex} className="text-xs text-gray-500">
                              • {app}
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Standards Compliance</h3>
                  <div className="space-y-3">
                    {[
                      "ASTM A240 - Chromium and Chromium-Nickel Stainless Steel Plate",
                      "ASTM A36 - Carbon Structural Steel",
                      "ASTM A516 - Pressure Vessel Plates, Carbon Steel",
                      "ASTM A572 - High-Strength Low-Alloy Columbium-Vanadium Structural Steel",
                      "ASME SA240 - Stainless Steel Plate, Sheet, and Strip",
                      "DIN 17440 - Stainless Steel Flat Products",
                      "JIS G4304 - Hot-rolled Stainless Steel Plate, Sheet and Strip",
                      "EN 10088 - Stainless Steels",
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
                      <span>Surface Quality: Ra ≤ 0.5μm</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Flatness: ≤ 2mm/m</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Edge Quality: Smooth Cut Edges</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Material Certification: EN 10204 3.1</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Third Party Inspection Available</span>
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
          <h2 className="text-3xl font-bold mb-4">Need Sheets & Plates?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, custom sizes, and pricing for our complete sheets and plates range.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              <Link href="/contact">Request Quote</Link>
              
            </Button>
            <Button size="lg" variant="outline" className="border-white text-blue-900 hover:bg-white hover:text-blue-900">
            <Link href="/contact">Technical Support</Link>  
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
