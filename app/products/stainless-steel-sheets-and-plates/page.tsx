import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator } from "lucide-react"
import Link from "next/link"

export default function StainlessSteelSheetsAndPlatesPage() {
  const grades = [
    {
      grade: "SS 304/304L",
      composition: "18Cr-8Ni",
      applications: ["Food Processing", "Chemical Equipment", "Architecture"],
      finish: ["2B", "BA", "No.4", "HL"],
    },
    {
      grade: "SS 316/316L",
      composition: "18Cr-10Ni-2Mo",
      applications: ["Marine", "Pharmaceutical", "Chemical Processing"],
      finish: ["2B", "BA", "No.4", "HL"],
    },
    {
      grade: "SS 321",
      composition: "18Cr-9Ni-Ti",
      applications: ["High Temperature", "Aircraft Exhaust", "Furnace Parts"],
      finish: ["2B", "No.1", "No.4"],
    },
    {
      grade: "SS 310/310S",
      composition: "25Cr-20Ni",
      applications: ["Furnace Parts", "Heat Exchangers", "Kilns"],
      finish: ["2B", "No.1", "No.4"],
    },
  ]

  const specifications = [
    { standard: "ASTM A240", description: "Chromium and Chromium-Nickel Stainless Steel Plate, Sheet, and Strip" },
    {
      standard: "ASTM A167",
      description: "Stainless and Heat-Resisting Chromium-Nickel Steel Plate, Sheet, and Strip",
    },
    {
      standard: "EN 10088-2",
      description: "Stainless steels - Technical delivery conditions for sheet/plate and strip",
    },
    { standard: "JIS G4304", description: "Hot-rolled stainless steel plate, sheet and strip" },
    { standard: "JIS G4305", description: "Cold-rolled stainless steel plate, sheet and strip" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-2 mb-4">
              <Badge variant="secondary">Stainless Steel</Badge>
              <Badge variant="secondary">Sheets & Plates</Badge>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Stainless Steel Sheets and Plates</h1>
            <p className="text-xl text-blue-100 mb-8">
              Premium quality stainless steel sheets and plates in various grades, finishes, and sizes for diverse
              industrial applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="w-5 h-5 mr-2" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
                asChild
              >
                <a href="/dhanvika_global_catalog.pdf" download>
                  <Download className="w-5 h-5 mr-2" />
                  Download Catalog
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
              >
                <Calculator className="w-5 h-5 mr-2" />
                <Link href="/metal-calculator">Weight Calculator</Link>
                
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="grades">Grades</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="finishes">Finishes</TabsTrigger>
              <TabsTrigger value="sizes">Sizes</TabsTrigger>
              <TabsTrigger value="applications">Applications</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Stainless Steel Sheets and Plates</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      Our stainless steel sheets and plates are manufactured to the highest quality standards, offering
                      excellent corrosion resistance, durability, and aesthetic appeal. Available in various grades and
                      finishes to meet specific application requirements.
                    </p>
                    <p>
                      We supply both hot-rolled and cold-rolled stainless steel sheets and plates in standard and custom
                      sizes. Our products are widely used in construction, food processing, chemical, pharmaceutical,
                      and decorative applications.
                    </p>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Excellent corrosion resistance</li>
                      <li>• High strength and durability</li>
                      <li>• Easy to clean and maintain</li>
                      <li>• Wide range of surface finishes</li>
                      <li>• Good formability and weldability</li>
                      <li>• Hygienic and food-safe</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <Image
                    src="/sheets-and-plates/ss-304-sheets-plate.jpg"
                    alt="Stainless Steel Sheets"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="grades" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Available Grades</h2>
              <div className="grid gap-6">
                {grades.map((grade, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="grid lg:grid-cols-4 gap-4">
                        <div>
                          <h3 className="font-semibold text-lg text-blue-900">{grade.grade}</h3>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Composition</p>
                          <p className="text-sm text-gray-600">{grade.composition}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Available Finishes</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {grade.finish.map((finish, finishIndex) => (
                              <Badge key={finishIndex} variant="outline" className="text-xs">
                                {finish}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Key Applications</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {grade.applications.map((app, appIndex) => (
                              <Badge key={appIndex} variant="outline" className="text-xs">
                                {app}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Standards & Specifications</h2>
              <div className="grid gap-4">
                {specifications.map((spec, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-blue-900">{spec.standard}</h3>
                          <p className="text-sm text-gray-600 mt-1">{spec.description}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="finishes" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Surface Finishes</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    finish: "2B Finish",
                    description:
                      "Cold rolled, annealed, pickled and skin passed. Smooth, moderately reflective finish.",
                    applications: ["General purpose", "Kitchen equipment", "Food processing"],
                  },
                  {
                    finish: "BA Finish (Bright Annealed)",
                    description: "Bright, highly reflective finish obtained by annealing in controlled atmosphere.",
                    applications: ["Decorative applications", "Mirrors", "Reflectors"],
                  },
                  {
                    finish: "No.4 Finish",
                    description: "General purpose polished finish with visible grain lines.",
                    applications: ["Architectural", "Kitchen equipment", "Food service"],
                  },
                  {
                    finish: "HL Finish (Hair Line)",
                    description: "Continuous parallel polishing lines, satin appearance.",
                    applications: ["Architectural", "Elevator panels", "Decorative"],
                  },
                  {
                    finish: "No.8 Mirror Finish",
                    description: "Highly reflective mirror-like finish.",
                    applications: ["Decorative", "Reflectors", "Mirrors"],
                  },
                  {
                    finish: "Embossed/Patterned",
                    description: "Various patterns and textures for decorative applications.",
                    applications: ["Architectural", "Interior design", "Decorative panels"],
                  },
                ].map((item, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg text-blue-900 mb-2">{item.finish}</h3>
                      <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                      <div>
                        <p className="text-sm font-medium mb-1">Common Applications:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.applications.map((app, appIndex) => (
                            <Badge key={appIndex} variant="outline" className="text-xs">
                              {app}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="sizes" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Available Sizes</h2>
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Sheets</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Thickness:</strong> 0.3mm to 6mm
                      </p>
                      <p>
                        <strong>Width:</strong> 1000mm, 1219mm, 1500mm
                      </p>
                      <p>
                        <strong>Length:</strong> 2000mm, 2438mm, 3000mm, 6000mm
                      </p>
                      <p>
                        <strong>Standard Sizes:</strong> 4'x8', 4'x10', 5'x10'
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Plates</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Thickness:</strong> 6mm to 100mm
                      </p>
                      <p>
                        <strong>Width:</strong> Up to 2500mm
                      </p>
                      <p>
                        <strong>Length:</strong> Up to 12000mm
                      </p>
                      <p>
                        <strong>Custom Sizes:</strong> Available on request
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="applications" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Applications</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    industry: "Food Processing",
                    applications: [
                      "Food preparation surfaces",
                      "Storage tanks",
                      "Conveyor systems",
                      "Kitchen equipment",
                    ],
                  },
                  {
                    industry: "Architecture",
                    applications: ["Building facades", "Roofing", "Interior panels", "Elevator doors"],
                  },
                  {
                    industry: "Chemical",
                    applications: ["Process vessels", "Storage tanks", "Heat exchangers", "Reactor components"],
                  },
                  {
                    industry: "Pharmaceutical",
                    applications: ["Clean room panels", "Equipment surfaces", "Storage vessels", "Process equipment"],
                  },
                  {
                    industry: "Automotive",
                    applications: ["Exhaust systems", "Trim components", "Fuel tanks", "Decorative parts"],
                  },
                  {
                    industry: "Marine",
                    applications: ["Deck plates", "Structural components", "Fittings", "Railings"],
                  },
                ].map((item, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg text-blue-900 mb-3">{item.industry}</h3>
                      <ul className="space-y-1">
                        {item.applications.map((app, appIndex) => (
                          <li key={appIndex} className="text-sm text-gray-600">
                            • {app}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Get competitive pricing on high-quality stainless steel sheets and plates.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Request Quote Now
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
