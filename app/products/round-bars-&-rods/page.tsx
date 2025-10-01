import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Calculator, FileText, Phone, Mail } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Round Bars & Rods - Stainless Steel, Alloy Steel, Carbon Steel | Dhanvika Global",
  description:
    "Premium quality round bars and rods in stainless steel, alloy steel, carbon steel, and exotic alloys. Available in various grades and sizes for industrial applications.",
  keywords:
    "round bars, rods, stainless steel bars, alloy steel rods, carbon steel bars, bright bars, black bars, industrial bars",
}

export default function RoundBarsRodsPage() {
  const materials = [
    {
      name: "Stainless Steel",
      grades: ["304/304L", "316/316L", "321", "347", "410", "420", "430", "17-4 PH"],
      applications: ["Food processing", "Chemical industry", "Marine applications", "Architectural"],
    },
    {
      name: "Duplex Steel",
      grades: ["S32205", "S32750", "S32760", "S31803"],
      applications: ["Oil & gas", "Chemical processing", "Marine industry", "Pulp & paper"],
    },
    {
      name: "Carbon Steel",
      grades: ["A36", "1018", "1045", "4140", "4340"],
      applications: ["Construction", "Automotive", "Machinery", "General engineering"],
    },
    {
      name: "Alloy Steel",
      grades: ["4140", "4340", "8620", "9310", "52100"],
      applications: ["Aerospace", "Automotive", "Tool making", "High-stress applications"],
    },
    {
      name: "Nickel Alloys",
      grades: ["Inconel 600", "Inconel 625", "Hastelloy C276", "Monel 400"],
      applications: ["High temperature", "Corrosive environments", "Aerospace", "Chemical processing"],
    },
  ]

  const specifications = [
    {
      property: "Diameter Range",
      value: "6mm to 300mm",
    },
    {
      property: "Length",
      value: "Up to 12 meters",
    },
    {
      property: "Finish",
      value: "Bright, Black, Peeled, Ground",
    },
    {
      property: "Tolerance",
      value: "±0.1mm to ±0.5mm",
    },
    {
      property: "Surface Finish",
      value: "Ra 0.8 to Ra 3.2 μm",
    },
  ]

  const standards = [
    "ASTM A276",
    "ASTM A479",
    "ASTM A564",
    "ASTM A582",
    "ASTM A705",
    "ASME SA276",
    "ASME SA479",
    "EN 10088",
    "JIS G4303",
    "DIN 1.4301",
  ]

  const applications = [
    {
      industry: "Automotive",
      uses: ["Axles", "Shafts", "Fasteners", "Engine components"],
    },
    {
      industry: "Aerospace",
      uses: ["Landing gear", "Engine parts", "Structural components", "Fasteners"],
    },
    {
      industry: "Oil & Gas",
      uses: ["Pump shafts", "Valve stems", "Drilling equipment", "Subsea components"],
    },
    {
      industry: "Chemical",
      uses: ["Reactor components", "Heat exchanger parts", "Pump components", "Valve parts"],
    },
    {
      industry: "Food Processing",
      uses: ["Conveyor systems", "Processing equipment", "Sanitary fittings", "Storage tanks"],
    },
    {
      industry: "Construction",
      uses: ["Reinforcement bars", "Structural elements", "Architectural features", "Fasteners"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Round Bars & Rods</h1>
            <p className="text-xl mb-8 text-blue-100">
              Premium quality round bars and rods in various materials and grades for diverse industrial applications
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-900 border-white hover:bg-white hover:text-blue-900"
                asChild
              >
                <a href="/dhanvika_global_catalog.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Catalog
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="standards">Standards</TabsTrigger>
            <TabsTrigger value="technical">Technical Data</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                  <CardDescription>High-quality round bars and rods for industrial applications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Dhanvika Global offers a comprehensive range of round bars and rods manufactured from premium
                    quality materials including stainless steel, carbon steel, alloy steel, and exotic alloys. Our
                    products are precision-engineered to meet the demanding requirements of various industries.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">50+</div>
                      <div className="text-sm text-gray-600">Material Grades</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">300mm</div>
                      <div className="text-sm text-gray-600">Max Diameter</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <span>Precision machined to tight tolerances</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <span>Multiple surface finishes available</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <span>Wide range of diameters and lengths</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <span>Certified material test certificates</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <span>Custom cutting and machining services</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="materials" className="space-y-6">
            <div className="grid gap-6">
              {materials.map((material, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{material.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Available Grades:</h4>
                        <div className="flex flex-wrap gap-2">
                          {material.grades.map((grade, gradeIndex) => (
                            <Badge key={gradeIndex} variant="secondary">
                              {grade}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Applications:</h4>
                        <ul className="space-y-1">
                          {material.applications.map((app, appIndex) => (
                            <li key={appIndex} className="text-sm text-gray-600">
                              • {app}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Technical Specifications</CardTitle>
                <CardDescription>Standard specifications for round bars and rods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    {specifications.map((spec, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="font-medium">{spec.property}</span>
                        <span className="text-gray-600">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Available Finishes:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span>Bright Finish - Smooth, polished surface</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span>Black Finish - Hot rolled, scaled surface</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span>Peeled Finish - Machined surface</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span>Ground Finish - Precision ground surface</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {applications.map((app, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{app.industry}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {app.uses.map((use, useIndex) => (
                        <li key={useIndex} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                          <span className="text-sm">{use}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="standards" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Standards & Certifications</CardTitle>
                <CardDescription>Our round bars and rods comply with international standards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {standards.map((standard, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg text-center">
                      <span className="font-medium">{standard}</span>
                    </div>
                  ))}
                </div>
                <Separator className="my-6" />
                <div className="space-y-4">
                  <h4 className="font-semibold">Quality Certifications:</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ul className="space-y-2">
                      <li>• ISO 9001:2015 Quality Management</li>
                      <li>• ISO 14001:2015 Environmental Management</li>
                      <li>• OHSAS 18001 Occupational Health & Safety</li>
                    </ul>
                    <ul className="space-y-2">
                      <li>• PED 2014/68/EU Pressure Equipment Directive</li>
                      <li>• AD 2000 Merkblatt</li>
                      <li>• NACE MR0175/ISO 15156</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="technical" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Chemical Composition</CardTitle>
                  <CardDescription>Typical composition for common grades</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-medium mb-2">304 Stainless Steel:</h5>
                      <div className="text-sm space-y-1">
                        <div>Carbon: ≤0.08%</div>
                        <div>Chromium: 18.0-20.0%</div>
                        <div>Nickel: 8.0-10.5%</div>
                        <div>Manganese: ≤2.0%</div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">316 Stainless Steel:</h5>
                      <div className="text-sm space-y-1">
                        <div>Carbon: ≤0.08%</div>
                        <div>Chromium: 16.0-18.0%</div>
                        <div>Nickel: 10.0-14.0%</div>
                        <div>Molybdenum: 2.0-3.0%</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mechanical Properties</CardTitle>
                  <CardDescription>Typical mechanical properties</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-medium mb-2">304 Stainless Steel:</h5>
                      <div className="text-sm space-y-1">
                        <div>Tensile Strength: 515 MPa min</div>
                        <div>Yield Strength: 205 MPa min</div>
                        <div>Elongation: 40% min</div>
                        <div>Hardness: 92 HRB max</div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">316 Stainless Steel:</h5>
                      <div className="text-sm space-y-1">
                        <div>Tensile Strength: 515 MPa min</div>
                        <div>Yield Strength: 205 MPa min</div>
                        <div>Elongation: 40% min</div>
                        <div>Hardness: 95 HRB max</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold">Ready to Order Round Bars & Rods?</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Get instant quotes, technical datasheets, and expert consultation for your round bar and rod requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-900 border-white hover:bg-white hover:text-blue-900"
              >
                <Calculator className="mr-2 h-5 w-5" />
                <Link href="/metal-calculator">Weight Calculator</Link>
                
              </Button>
              
            </div>
            <div className="flex justify-center space-x-8 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+91 9256613380</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@dhanvikaglobal.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
