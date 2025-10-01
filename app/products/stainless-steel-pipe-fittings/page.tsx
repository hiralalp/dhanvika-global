import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Stainless Steel Pipe Fittings | Dhanvika Global",
  description:
    "Premium quality stainless steel pipe fittings including elbows, tees, reducers, caps, and couplings. Available in 304, 316, 321, 347 grades with ASME B16.9 compliance.",
  keywords:
    "stainless steel pipe fittings, SS pipe fittings, 304 fittings, 316 fittings, ASME B16.9, butt weld fittings",
}

export default function StainlessSteelPipeFittingsPage() {
  const grades = [
    {
      grade: "304/304L",
      description: "General purpose austenitic stainless steel",
      applications: "Food processing, chemical equipment, architectural applications",
      corrosionResistance: "Good general corrosion resistance",
    },
    {
      grade: "316/316L",
      description: "Molybdenum-bearing austenitic stainless steel",
      applications: "Marine environments, pharmaceutical, chemical processing",
      corrosionResistance: "Superior corrosion resistance, especially to chlorides",
    },
    {
      grade: "321",
      description: "Titanium stabilized austenitic stainless steel",
      applications: "High temperature applications, aircraft exhaust systems",
      corrosionResistance: "Good high-temperature corrosion resistance",
    },
    {
      grade: "347",
      description: "Niobium stabilized austenitic stainless steel",
      applications: "High temperature chemical processing, power generation",
      corrosionResistance: "Excellent high-temperature oxidation resistance",
    },
  ]

  const fittingTypes = [
    {
      type: "Elbows",
      description: "90°, 45°, 180° elbows for direction changes",
      sizes: '1/2" to 48" NB',
      standards: "ASME B16.9, ASME B16.28",
    },
    {
      type: "Tees",
      description: "Equal and reducing tees for branch connections",
      sizes: '1/2" to 48" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Reducers",
      description: "Concentric and eccentric reducers",
      sizes: '1/2" to 48" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Caps",
      description: "End caps for pipe termination",
      sizes: '1/2" to 48" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Stub Ends",
      description: "For use with lap joint flanges",
      sizes: '1/2" to 48" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Crosses",
      description: "Four-way pipe connections",
      sizes: '1/2" to 24" NB',
      standards: "ASME B16.9",
    },
  ]

  const applications = [
    "Chemical and Petrochemical Processing",
    "Oil and Gas Industry",
    "Power Generation",
    "Food and Beverage Processing",
    "Pharmaceutical Industry",
    "Marine and Offshore",
    "Pulp and Paper",
    "Water Treatment",
    "HVAC Systems",
    "Architectural Applications",
  ]

  const standards = [
    "ASME B16.9 - Factory-made Wrought Butt-welding Fittings",
    "ASME B16.11 - Forged Fittings, Socket-Welding and Threaded",
    "ASME B16.28 - Wrought Steel Butt-Welding Short Radius Elbows",
    "ASTM A403 - Wrought Austenitic Stainless Steel Piping Fittings",
    "MSS SP-43 - Wrought Stainless Steel Butt-Welding Fittings",
    "DIN 2605 - Steel Butt-welding Pipe Fittings",
    "JIS B2313 - Steel Butt-welding Pipe Fittings",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Stainless Steel Pipe Fittings</h1>
            <p className="text-xl mb-8 text-blue-100">
              Premium quality stainless steel pipe fittings for critical applications. Available in multiple grades with
              complete ASME B16.9 compliance.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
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
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="standards">Standards</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                  <CardDescription>Comprehensive range of stainless steel pipe fittings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Our stainless steel pipe fittings are manufactured to the highest quality standards, providing
                    reliable performance in demanding applications. Available in various grades including 304, 316, 321,
                    and 347 stainless steel.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Size Range:</strong> 1/2" to 48" NB
                    </div>
                    <div>
                      <strong>Wall Thickness:</strong> SCH 5S to SCH XXS
                    </div>
                    <div>
                      <strong>End Connections:</strong> Butt Weld, Socket Weld, Threaded
                    </div>
                    <div>
                      <strong>Standards:</strong> ASME B16.9, ASTM A403
                    </div>
                  </div>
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
                      Hygienic and easy to clean
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Long service life
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      100% radiographic testing available
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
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
                        <h4 className="font-semibold mb-2">Applications:</h4>
                        <p className="text-sm text-gray-600">{grade.applications}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Corrosion Resistance:</h4>
                        <p className="text-sm text-gray-600">{grade.corrosionResistance}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="types" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fittingTypes.map((fitting, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{fitting.type}</CardTitle>
                    <CardDescription>{fitting.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>Size Range:</strong> {fitting.sizes}
                      </div>
                      <div>
                        <strong>Standards:</strong> {fitting.standards}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Industry Applications</CardTitle>
                <CardDescription>
                  Stainless steel pipe fittings serve critical functions across various industries
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {applications.map((application, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Badge variant="outline" className="mr-3">
                        {index + 1}
                      </Badge>
                      <span className="text-sm">{application}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="standards" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Standards & Specifications</CardTitle>
                <CardDescription>Our stainless steel pipe fittings comply with international standards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {standards.map((standard, index) => (
                    <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                      <Badge variant="secondary" className="mr-3 mt-1">
                        {index + 1}
                      </Badge>
                      <span className="text-sm">{standard}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="technical" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Chemical Composition (%)</CardTitle>
                  <CardDescription>Typical composition for Grade 316L</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Element</th>
                          <th className="text-left p-2">Min</th>
                          <th className="text-left p-2">Max</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-2">Carbon</td>
                          <td className="p-2">-</td>
                          <td className="p-2">0.030</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Chromium</td>
                          <td className="p-2">16.0</td>
                          <td className="p-2">18.0</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Nickel</td>
                          <td className="p-2">10.0</td>
                          <td className="p-2">14.0</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Molybdenum</td>
                          <td className="p-2">2.0</td>
                          <td className="p-2">3.0</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mechanical Properties</CardTitle>
                  <CardDescription>Typical properties for Grade 316L</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Tensile Strength:</span>
                      <span className="font-semibold">515 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Yield Strength:</span>
                      <span className="font-semibold">205 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Elongation:</span>
                      <span className="font-semibold">40% min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hardness:</span>
                      <span className="font-semibold">217 HB max</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Need Stainless Steel Pipe Fittings?</h2>
            <p className="text-xl mb-6 text-blue-100">
              Get expert consultation and competitive quotes for your specific requirements
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="mr-2 h-5 w-5" />
                <Link href="/contact">Call Now</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
              >
                <Calculator className="mr-2 h-5 w-5" />
                <Link href="/metal-calculator"></Link>
                Weight Calculator
              </Button>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
