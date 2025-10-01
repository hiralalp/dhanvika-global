import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calculator, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Stainless Steel Flanges | Dhanvika Global",
  description:
    "Premium quality stainless steel flanges in various grades including 304, 316, 321, 347. ASME B16.5, B16.47 compliant flanges for industrial applications.",
}

export default function StainlessSteelFlangesPage() {
  const grades = [
    {
      grade: "SS 304/304L",
      description: "General purpose austenitic stainless steel",
      applications: "Food processing, chemical equipment, architectural applications",
      corrosionResistance: "Good general corrosion resistance",
    },
    {
      grade: "SS 316/316L",
      description: "Molybdenum-bearing austenitic stainless steel",
      applications: "Marine environments, chemical processing, pharmaceuticals",
      corrosionResistance: "Excellent corrosion resistance, especially to chlorides",
    },
    {
      grade: "SS 321",
      description: "Titanium stabilized austenitic stainless steel",
      applications: "High temperature applications, aircraft exhaust systems",
      corrosionResistance: "Good high temperature oxidation resistance",
    },
    {
      grade: "SS 347",
      description: "Niobium stabilized austenitic stainless steel",
      applications: "High temperature chemical processing, power generation",
      corrosionResistance: "Excellent high temperature corrosion resistance",
    },
    {
      grade: "SS 904L",
      description: "Super austenitic stainless steel",
      applications: "Severe corrosive environments, seawater applications",
      corrosionResistance: "Superior corrosion resistance to acids and chlorides",
    },
  ]

  const flangeTypes = [
    {
      type: "Weld Neck Flanges",
      description: "Butt welded to pipe, provides smooth bore and excellent strength",
      applications: "High pressure and temperature applications",
    },
    {
      type: "Slip On Flanges",
      description: "Slipped over pipe and fillet welded, economical option",
      applications: "Low pressure applications, easy installation",
    },
    {
      type: "Socket Weld Flanges",
      description: "Pipe inserted into socket and fillet welded",
      applications: "Small bore piping, high pressure applications",
    },
    {
      type: "Threaded Flanges",
      description: "Screwed onto pipe without welding",
      applications: "Low pressure, non-critical applications",
    },
    {
      type: "Blind Flanges",
      description: "Solid disc used to close pipe ends or vessel openings",
      applications: "Pressure testing, future connections",
    },
    {
      type: "Lap Joint Flanges",
      description: "Used with stub ends, allows easy alignment",
      applications: "Frequent dismantling, dissimilar metals",
    },
  ]

  const standards = [
    "ASME B16.5 (NPS 1/2 to 24)",
    "ASME B16.47 Series A & B (NPS 26 to 60)",
    "ASME B16.36 (Orifice Flanges)",
    "MSS SP-44 (Steel Pipeline Flanges)",
    "API 605 (Large Diameter Carbon Steel Flanges)",
    "DIN 2527, 2566, 2573, 2576, 2641, 2642, 2655",
    "BS 4504, BS 10",
    "JIS B2220",
    "GOST 12820, 12821",
  ]

  const applications = [
    {
      industry: "Oil & Gas",
      applications: ["Refineries", "Petrochemical plants", "Offshore platforms", "Pipeline systems"],
    },
    {
      industry: "Chemical Processing",
      applications: ["Chemical reactors", "Process piping", "Storage tanks", "Heat exchangers"],
    },
    {
      industry: "Power Generation",
      applications: ["Steam systems", "Cooling water systems", "Fuel handling", "Waste treatment"],
    },
    {
      industry: "Food & Beverage",
      applications: ["Processing equipment", "Storage tanks", "Piping systems", "Sanitary applications"],
    },
    {
      industry: "Pharmaceuticals",
      applications: ["Clean room systems", "Process equipment", "Storage vessels", "Transfer lines"],
    },
    {
      industry: "Water Treatment",
      applications: ["Desalination plants", "Water treatment facilities", "Sewage treatment", "Distribution systems"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Stainless Steel Flanges</h1>
            <p className="text-xl mb-8 text-blue-100">
              Premium quality stainless steel flanges in various grades and configurations. ASME B16.5, B16.47 compliant
              flanges for demanding industrial applications.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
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
            <TabsTrigger value="grades">Grades</TabsTrigger>
            <TabsTrigger value="types">Types</TabsTrigger>
            <TabsTrigger value="advantages">Advantages</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="technical">Technical Data</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Dhanvika Global manufactures and supplies premium quality stainless steel flanges in various grades
                    and configurations. Our flanges are designed to meet the most demanding industrial applications with
                    superior corrosion resistance and mechanical properties.
                  </p>
                  <p>
                    Available in multiple grades including 304, 316, 321, 347, and 904L, our stainless steel flanges
                    offer excellent performance in diverse environments from food processing to chemical and
                    petrochemical industries.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Superior corrosion resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      High temperature performance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent mechanical properties
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Multiple grade options
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      ASME B16.5 & B16.47 compliant
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Various flange types available
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Size Range & Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Size Range</h4>
                    <p>NPS 1/2" to 60" (DN15 to DN1500)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Pressure Class</h4>
                    <p>150# to 2500# (PN6 to PN420)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Face Type</h4>
                    <p>RF, FF, RTJ, Groove & Tongue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="grades" className="space-y-6">
            <div className="grid gap-6">
              {grades.map((grade, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{grade.grade}</CardTitle>
                    <CardDescription>{grade.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Applications</h4>
                        <p className="text-sm text-gray-600">{grade.applications}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Corrosion Resistance</h4>
                        <p className="text-sm text-gray-600">{grade.corrosionResistance}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="types" className="space-y-6">
            <div className="grid gap-6">
              {flangeTypes.map((type, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{type.type}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <h4 className="font-semibold mb-2">Typical Applications</h4>
                      <p className="text-sm text-gray-600">{type.applications}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="advantages" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Material Advantages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Badge variant="secondary">1</Badge>
                    <div>
                      <h4 className="font-semibold">Corrosion Resistance</h4>
                      <p className="text-sm text-gray-600">Excellent resistance to various corrosive environments</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Badge variant="secondary">2</Badge>
                    <div>
                      <h4 className="font-semibold">Temperature Performance</h4>
                      <p className="text-sm text-gray-600">Maintains properties at elevated temperatures</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Badge variant="secondary">3</Badge>
                    <div>
                      <h4 className="font-semibold">Hygiene & Cleanliness</h4>
                      <p className="text-sm text-gray-600">Easy to clean and maintain, suitable for food/pharma</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Design Advantages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Badge variant="secondary">1</Badge>
                    <div>
                      <h4 className="font-semibold">Leak-Proof Design</h4>
                      <p className="text-sm text-gray-600">Precision machined surfaces ensure tight sealing</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Badge variant="secondary">2</Badge>
                    <div>
                      <h4 className="font-semibold">Easy Installation</h4>
                      <p className="text-sm text-gray-600">Standard dimensions for easy replacement and installation</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Badge variant="secondary">3</Badge>
                    <div>
                      <h4 className="font-semibold">Long Service Life</h4>
                      <p className="text-sm text-gray-600">Durable construction for extended operational life</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {applications.map((app, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{app.industry}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {app.applications.map((application, appIndex) => (
                        <li key={appIndex} className="flex items-center">
                          <Badge variant="outline" className="mr-2">
                            •
                          </Badge>
                          {application}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="technical" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Standards & Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {standards.map((standard, index) => (
                      <div key={index} className="flex items-center">
                        <Badge variant="outline" className="mr-2">
                          ✓
                        </Badge>
                        {standard}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Testing & Quality Assurance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Mechanical Testing</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Tensile strength testing</li>
                        <li>• Yield strength verification</li>
                        <li>• Elongation measurement</li>
                        <li>• Hardness testing</li>
                        <li>• Impact testing (when required)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Non-Destructive Testing</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Liquid penetrant testing</li>
                        <li>• Magnetic particle testing</li>
                        <li>• Ultrasonic testing</li>
                        <li>• Radiographic testing</li>
                        <li>• Dimensional inspection</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-blue-900">Need Stainless Steel Flanges for Your Project?</h2>
              <p className="text-blue-700 max-w-2xl mx-auto">
                Get expert consultation and competitive quotes for your stainless steel flange requirements. Our
                technical team is ready to help you select the right grade and configuration.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-5 w-5" />
                  <Link href="/contact">Request Quote</Link>
                  
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  <Calculator className="mr-2 h-5 w-5" />
                  <Link href="/metal-calculator"></Link>
                  Weight Calculator
                </Button>
                
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
