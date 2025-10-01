import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Duplex & Super Duplex Steel Pipe Fittings | Dhanvika Global",
  description:
    "High-performance duplex and super duplex steel pipe fittings for corrosive environments. S32205, S32750, S32760 grades with superior strength and corrosion resistance.",
  keywords:
    "duplex steel fittings, super duplex fittings, S32205 fittings, S32750 fittings, S32760 fittings, corrosion resistant fittings",
}

export default function DuplexSuperDuplexSteelFittingsPage() {
  const grades = [
    {
      grade: "S32205 (2205)",
      description: "Standard duplex stainless steel",
      pren: "35",
      applications: "Chemical processing, oil & gas, marine",
      corrosionResistance: "Excellent resistance to chloride stress corrosion cracking",
    },
    {
      grade: "S32750 (2507)",
      description: "Super duplex stainless steel",
      pren: "42",
      applications: "Offshore platforms, seawater systems, chemical plants",
      corrosionResistance: "Superior resistance to pitting and crevice corrosion",
    },
    {
      grade: "S32760 (Zeron 100)",
      description: "Super duplex with enhanced properties",
      pren: "42+",
      applications: "Severe marine environments, high chloride applications",
      corrosionResistance: "Outstanding resistance in aggressive chloride environments",
    },
    {
      grade: "S31803",
      description: "Lean duplex stainless steel",
      pren: "35",
      applications: "Structural applications, moderate corrosive environments",
      corrosionResistance: "Good general corrosion resistance",
    },
  ]

  const fittingTypes = [
    {
      type: "Elbows",
      description: "90°, 45°, 180° elbows for high-pressure applications",
      sizes: '1/2" to 24" NB',
      standards: "ASME B16.9, MSS SP-43",
    },
    {
      type: "Tees",
      description: "Equal and reducing tees for branch connections",
      sizes: '1/2" to 24" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Reducers",
      description: "Concentric and eccentric reducers",
      sizes: '1/2" to 24" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Caps",
      description: "End caps for pipe termination",
      sizes: '1/2" to 24" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Stub Ends",
      description: "For use with lap joint flanges",
      sizes: '1/2" to 24" NB',
      standards: "ASME B16.9",
    },
    {
      type: "Crosses",
      description: "Four-way pipe connections",
      sizes: '1/2" to 12" NB',
      standards: "ASME B16.9",
    },
  ]

  const applications = [
    "Offshore Oil & Gas Platforms",
    "Seawater Desalination Plants",
    "Chemical Processing Equipment",
    "Marine and Subsea Applications",
    "Pulp and Paper Industry",
    "Petrochemical Refineries",
    "Power Generation (FGD Systems)",
    "Wastewater Treatment",
    "Heat Exchangers",
    "Pressure Vessels",
  ]

  const advantages = [
    {
      title: "High Strength",
      description: "Twice the strength of austenitic stainless steels",
    },
    {
      title: "Corrosion Resistance",
      description: "Superior resistance to chloride stress corrosion cracking",
    },
    {
      title: "Cost Effective",
      description: "Lower nickel content reduces material costs",
    },
    {
      title: "Temperature Range",
      description: "Service temperature from -50°C to +300°C",
    },
    {
      title: "Weldability",
      description: "Good weldability with proper procedures",
    },
    {
      title: "Fatigue Resistance",
      description: "Excellent fatigue resistance in marine environments",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Duplex & Super Duplex Steel Pipe Fittings</h1>
            <p className="text-xl mb-8 text-blue-100">
              High-performance pipe fittings engineered for the most demanding corrosive environments. Superior strength
              and corrosion resistance for critical applications.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="contact">Request Quote</Link>
                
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
                  <CardDescription>Advanced duplex and super duplex steel pipe fittings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Our duplex and super duplex steel pipe fittings combine the best properties of austenitic and
                    ferritic stainless steels, offering superior strength and corrosion resistance for the most
                    challenging applications.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Size Range:</strong> 1/2" to 24" NB
                    </div>
                    <div>
                      <strong>Wall Thickness:</strong> SCH 10S to SCH XXS
                    </div>
                    <div>
                      <strong>End Connections:</strong> Butt Weld, Socket Weld
                    </div>
                    <div>
                      <strong>Standards:</strong> ASME B16.9, ASTM A815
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
                      Twice the strength of 316L stainless steel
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
                      Superior pitting and crevice corrosion resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      High PREN values (35-42+)
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Cost-effective alternative to super austenitic grades
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      100% ultrasonic testing available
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
                      <Badge variant="outline">PREN: {grade.pren}</Badge>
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
                <CardDescription>
                  Duplex and super duplex steel fittings excel in aggressive environments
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

          <TabsContent value="technical" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Chemical Composition (%)</CardTitle>
                  <CardDescription>Typical composition for Grade S32205</CardDescription>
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
                          <td className="p-2">22.0</td>
                          <td className="p-2">23.0</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Nickel</td>
                          <td className="p-2">4.5</td>
                          <td className="p-2">6.5</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Molybdenum</td>
                          <td className="p-2">3.0</td>
                          <td className="p-2">3.5</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Nitrogen</td>
                          <td className="p-2">0.14</td>
                          <td className="p-2">0.20</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mechanical Properties</CardTitle>
                  <CardDescription>Typical properties for Grade S32205</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Tensile Strength:</span>
                      <span className="font-semibold">620 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Yield Strength:</span>
                      <span className="font-semibold">450 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Elongation:</span>
                      <span className="font-semibold">25% min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hardness:</span>
                      <span className="font-semibold">290 HB max</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Impact Energy:</span>
                      <span className="font-semibold">60 J min (-46°C)</span>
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
            <h2 className="text-3xl font-bold mb-4">Need Duplex Steel Pipe Fittings?</h2>
            <p className="text-xl mb-6 text-blue-100">Get expert consultation for your high-performance applications</p>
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
