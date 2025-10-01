import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download, Mail, Phone } from "lucide-react"

export default function StainlessSteelPipesPage() {
  const grades = [
    {
      grade: "SS 304/304L",
      description: "Most widely used austenitic stainless steel with excellent corrosion resistance",
      applications: ["Food processing", "Chemical equipment", "Architecture", "Kitchen equipment"],
      chemicalComposition: {
        Carbon: "≤0.08% (304) / ≤0.03% (304L)",
        Chromium: "18.0-20.0%",
        Nickel: "8.0-10.5%",
        Manganese: "≤2.0%",
      },
    },
    {
      grade: "SS 316/316L",
      description: "Enhanced corrosion resistance due to molybdenum addition",
      applications: ["Marine environments", "Chemical processing", "Pharmaceuticals", "Medical devices"],
      chemicalComposition: {
        Carbon: "≤0.08% (316) / ≤0.03% (316L)",
        Chromium: "16.0-18.0%",
        Nickel: "10.0-14.0%",
        Molybdenum: "2.0-3.0%",
      },
    },
    {
      grade: "SS 321",
      description: "Titanium stabilized grade for high temperature applications",
      applications: ["Aircraft exhaust", "High temperature service", "Heat exchangers", "Furnace parts"],
      chemicalComposition: {
        Carbon: "≤0.08%",
        Chromium: "17.0-19.0%",
        Nickel: "9.0-12.0%",
        Titanium: "5×C min, 0.70% max",
      },
    },
    {
      grade: "SS 347",
      description: "Niobium stabilized grade with excellent high temperature properties",
      applications: ["High temperature applications", "Welded construction", "Aircraft exhaust", "Heat exchangers"],
      chemicalComposition: {
        Carbon: "≤0.08%",
        Chromium: "17.0-19.0%",
        Nickel: "9.0-13.0%",
        Niobium: "10×C min, 1.0% max",
      },
    },
  ]

  const specifications = [
    {
      standard: "ASTM A312",
      description:
        "Standard specification for seamless, welded, and heavily cold worked austenitic stainless steel pipes",
    },
    {
      standard: "ASTM A213",
      description:
        "Standard specification for seamless ferritic and austenitic alloy-steel boiler, superheater, and heat-exchanger tubes",
    },
    {
      standard: "ASTM A269",
      description:
        "Standard specification for seamless and welded austenitic stainless steel tubing for general service",
    },
    {
      standard: "ASME SA312",
      description: "ASME specification for seamless and welded austenitic stainless steel pipes",
    },
  ]

  const mechanicalProperties = [
    {
      grade: "304/304L",
      tensileStrength: "515 MPa min",
      yieldStrength: "205 MPa min (304) / 170 MPa min (304L)",
      elongation: "40% min",
      hardness: "201 HB max",
    },
    {
      grade: "316/316L",
      tensileStrength: "515 MPa min",
      yieldStrength: "205 MPa min (316) / 170 MPa min (316L)",
      elongation: "40% min",
      hardness: "217 HB max",
    },
    {
      grade: "321",
      tensileStrength: "515 MPa min",
      yieldStrength: "205 MPa min",
      elongation: "40% min",
      hardness: "217 HB max",
    },
    {
      grade: "347",
      tensileStrength: "515 MPa min",
      yieldStrength: "205 MPa min",
      elongation: "40% min",
      hardness: "201 HB max",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Stainless Steel Pipes and Tubes</h1>
            <p className="text-xl text-blue-100">
              High-quality stainless steel pipes and tubes in grades 304, 304L, 316, 316L, 321, 347, and other specialty
              grades for diverse industrial applications.
            </p>
          </div>
        </div>
      </section>

      {/* Product Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Stainless Steel Pipes & Tubes</h2>
              <p className="text-lg text-gray-700 mb-6">
                Dhanvika Global supplies high-quality stainless steel pipes and tubes manufactured to ASTM, ASME, DIN,
                and JIS standards. Our stainless steel products offer excellent corrosion resistance, durability, and
                performance in demanding applications across various industries.
              </p>
              <p className="text-gray-700 mb-6">
                Available in both seamless and welded forms, our stainless steel pipes and tubes are suitable for
                applications in chemical processing, food & beverage, pharmaceuticals, oil & gas, and architectural
                projects.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASTM A312/A213 Certified</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Seamless & Welded Options</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Multiple Grade Options</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Custom Lengths Available</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/pipes-and-tubes/nickel-alloy-200-201-Pipes.jpg"
                alt="Stainless steel pipes and tubes"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="grades" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="grades">Grades</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
              <TabsTrigger value="sizes">Sizes</TabsTrigger>
            </TabsList>

            <TabsContent value="grades" className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                {grades.map((grade, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold">{grade.grade}</h3>
                        <Badge variant="outline">Available</Badge>
                      </div>
                      <p className="text-gray-600 mb-4">{grade.description}</p>

                      <div className="mb-4">
                        <h4 className="font-medium mb-2">Key Applications:</h4>
                        <ul className="space-y-1">
                          {grade.applications.map((app, appIndex) => (
                            <li key={appIndex} className="text-sm text-gray-600 flex items-center">
                              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                              {app}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Chemical Composition:</h4>
                        <div className="space-y-1">
                          {Object.entries(grade.chemicalComposition).map(([element, percentage]) => (
                            <div key={element} className="flex justify-between text-sm">
                              <span className="text-gray-600">{element}:</span>
                              <span className="font-medium">{percentage}</span>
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
              <div className="grid md:grid-cols-2 gap-6">
                {specifications.map((spec, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <FileText className="w-5 h-5 text-blue-600 mr-2" />
                        <h3 className="text-lg font-semibold">{spec.standard}</h3>
                      </div>
                      <p className="text-gray-600">{spec.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Additional Standards</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {["DIN 17458", "JIS G3459", "EN 10216-5", "GOST 9941", "BS 3605", "NACE MR0175"].map(
                    (standard, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>{standard}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="properties" className="mt-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-3 text-left">Grade</th>
                      <th className="border border-gray-300 p-3 text-left">Tensile Strength</th>
                      <th className="border border-gray-300 p-3 text-left">Yield Strength</th>
                      <th className="border border-gray-300 p-3 text-left">Elongation</th>
                      <th className="border border-gray-300 p-3 text-left">Hardness</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mechanicalProperties.map((prop, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                        <td className="border border-gray-300 p-3 font-medium">{prop.grade}</td>
                        <td className="border border-gray-300 p-3">{prop.tensileStrength}</td>
                        <td className="border border-gray-300 p-3">{prop.yieldStrength}</td>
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
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Seamless Pipes</h3>
                    <div className="space-y-3">
                      <div>
                        <span className="font-medium">Outside Diameter:</span>
                        <span className="ml-2 text-gray-600">1/8" to 24" (3.17mm to 609.6mm)</span>
                      </div>
                      <div>
                        <span className="font-medium">Wall Thickness:</span>
                        <span className="ml-2 text-gray-600">SCH 5S to SCH XXS</span>
                      </div>
                      <div>
                        <span className="font-medium">Length:</span>
                        <span className="ml-2 text-gray-600">Up to 12 meters (40 feet)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Welded Pipes</h3>
                    <div className="space-y-3">
                      <div>
                        <span className="font-medium">Outside Diameter:</span>
                        <span className="ml-2 text-gray-600">1/2" to 48" (12.7mm to 1219mm)</span>
                      </div>
                      <div>
                        <span className="font-medium">Wall Thickness:</span>
                        <span className="ml-2 text-gray-600">SCH 5S to SCH 80</span>
                      </div>
                      <div>
                        <span className="font-medium">Length:</span>
                        <span className="ml-2 text-gray-600">Up to 12 meters (40 feet)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Common Schedule Sizes</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 p-2">NPS</th>
                        <th className="border border-gray-300 p-2">SCH 5S</th>
                        <th className="border border-gray-300 p-2">SCH 10S</th>
                        <th className="border border-gray-300 p-2">SCH 40S</th>
                        <th className="border border-gray-300 p-2">SCH 80S</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['1/2"', "1.65mm", "2.11mm", "2.77mm", "3.73mm"],
                        ['1"', "1.65mm", "2.77mm", "3.38mm", "4.55mm"],
                        ['2"', "1.65mm", "2.77mm", "3.91mm", "5.54mm"],
                        ['4"', "1.65mm", "3.05mm", "6.02mm", "8.56mm"],
                        ['6"', "1.65mm", "2.77mm", "7.11mm", "10.97mm"],
                      ].map((row, index) => (
                        <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                          {row.map((cell, cellIndex) => (
                            <td key={cellIndex} className="border border-gray-300 p-2 text-center">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-4">Inquire About Stainless Steel Pipes & Tubes</h2>
                  <p className="text-gray-600">
                    Get detailed specifications, pricing, and availability for our stainless steel pipes and tubes
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-blue-600" />
                        <span>+91 9256613380 (Pipes Division)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <span>pipes@dhanvikaglobal.com</span>
                      </div>
                    </div>

                    
                  </div>

                  <div>
                    

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Need Custom Specifications?</h4>
                      <p className="text-sm text-blue-700">
                        We can provide custom sizes, special grades, and tailored solutions for your specific project
                        requirements. Contact our technical team for expert guidance.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
