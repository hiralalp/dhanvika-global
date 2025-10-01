import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Monel Pipe Fittings | Dhanvika Global",
  description:
    "Premium Monel pipe fittings for marine and chemical applications. Monel 400, K-500 grades with exceptional seawater corrosion resistance.",
  keywords:
    "Monel pipe fittings, Monel 400 fittings, Monel K-500 fittings, marine fittings, seawater resistant fittings",
}

export default function MonelPipeFittingsPage() {
  const grades = [
    {
      grade: "Monel 400",
      description: "Nickel-copper alloy with excellent corrosion resistance",
      composition: "67% Ni, 30% Cu",
      applications: "Marine hardware, chemical processing, oil refining",
      corrosionResistance: "Outstanding resistance to seawater and marine atmospheres",
    },
    {
      grade: "Monel K-500",
      description: "Age-hardenable nickel-copper alloy",
      composition: "66% Ni, 29% Cu, 3% Al, 0.6% Ti",
      applications: "Pump shafts, valve stems, springs, fasteners",
      corrosionResistance: "Excellent corrosion resistance with higher strength",
    },
    {
      grade: "Monel R-405",
      description: "Free-machining version of Monel 400",
      composition: "67% Ni, 30% Cu, 0.025% S",
      applications: "Screw machine products, valve seats, water meter parts",
      corrosionResistance: "Similar to Monel 400 with improved machinability",
    },
  ]

  const fittingTypes = [
    {
      type: "Elbows",
      description: "90°, 45°, 180° elbows for marine applications",
      sizes: '1/2" to 12" NB',
      standards: "ASME B16.9, ASTM B366",
    },
    {
      type: "Tees",
      description: "Equal and reducing tees for branch connections",
      sizes: '1/2" to 12" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Reducers",
      description: "Concentric and eccentric reducers",
      sizes: '1/2" to 12" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Caps",
      description: "End caps for pipe termination",
      sizes: '1/2" to 12" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Stub Ends",
      description: "For use with lap joint flanges",
      sizes: '1/2" to 12" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Crosses",
      description: "Four-way pipe connections",
      sizes: '1/2" to 8" NB',
      standards: "ASME B16.9",
    },
  ]

  const applications = [
    "Marine and Offshore Platforms",
    "Seawater Piping Systems",
    "Chemical Processing Equipment",
    "Oil and Gas Refineries",
    "Desalination Plants",
    "Ship Building Industry",
    "Submarine Applications",
    "Coastal Power Plants",
    "Marine Hardware",
    "Saltwater Handling Systems",
  ]

  const advantages = [
    {
      title: "Seawater Resistance",
      description: "Exceptional resistance to seawater corrosion and marine fouling",
    },
    {
      title: "Stress Corrosion Cracking",
      description: "Excellent resistance to chloride stress corrosion cracking",
    },
    {
      title: "Biofouling Resistance",
      description: "Natural resistance to marine biological growth",
    },
    {
      title: "Thermal Conductivity",
      description: "Good thermal conductivity for heat transfer applications",
    },
    {
      title: "Fabricability",
      description: "Excellent formability and weldability characteristics",
    },
    {
      title: "Magnetic Properties",
      description: "Non-magnetic properties suitable for specialized applications",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Monel Pipe Fittings</h1>
            <p className="text-xl mb-8 text-blue-100">
              Premium Monel pipe fittings engineered for marine and chemical environments. Unmatched seawater corrosion
              resistance and reliability.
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
            <TabsTrigger value="advantages">Advantages</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                  <CardDescription>Premium Monel pipe fittings for marine environments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Our Monel pipe fittings are manufactured from high-quality nickel-copper alloys, providing
                    exceptional corrosion resistance in seawater and marine environments. Ideal for offshore, marine,
                    and chemical processing applications.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Size Range:</strong> 1/2" to 12" NB
                    </div>
                    <div>
                      <strong>Wall Thickness:</strong> SCH 5S to SCH XXS
                    </div>
                    <div>
                      <strong>Temperature Range:</strong> -196°C to +480°C
                    </div>
                    <div>
                      <strong>Standards:</strong> ASME B16.9, ASTM B366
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
                      Outstanding seawater corrosion resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent chloride stress corrosion cracking resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Natural biofouling resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Non-magnetic properties
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent fabricability
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      100% liquid penetrant testing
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
                    <CardTitle className="text-blue-900 flex items-center gap-3">
                      {grade.grade}
                      <Badge variant="outline">{grade.composition}</Badge>
                    </CardTitle>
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

          <TabsContent value="advantages" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advantages.map((advantage, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{advantage.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">{advantage.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Industry Applications</CardTitle>
                <CardDescription>Monel pipe fittings excel in marine and corrosive environments</CardDescription>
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

          <TabsContent value="technical" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Chemical Composition (%)</CardTitle>
                  <CardDescription>Typical composition for Monel 400</CardDescription>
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
                          <td className="p-2">Nickel</td>
                          <td className="p-2">63.0</td>
                          <td className="p-2">70.0</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Copper</td>
                          <td className="p-2">28.0</td>
                          <td className="p-2">34.0</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Iron</td>
                          <td className="p-2">-</td>
                          <td className="p-2">2.5</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Manganese</td>
                          <td className="p-2">-</td>
                          <td className="p-2">2.0</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Carbon</td>
                          <td className="p-2">-</td>
                          <td className="p-2">0.30</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mechanical Properties</CardTitle>
                  <CardDescription>Typical properties for Monel 400</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Tensile Strength:</span>
                      <span className="font-semibold">550 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Yield Strength:</span>
                      <span className="font-semibold">240 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Elongation:</span>
                      <span className="font-semibold">35% min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hardness:</span>
                      <span className="font-semibold">150 HB max</span>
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
            <h2 className="text-3xl font-bold mb-4">Need Monel Pipe Fittings?</h2>
            <p className="text-xl mb-6 text-blue-100">
              Get expert consultation for your marine and chemical applications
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
