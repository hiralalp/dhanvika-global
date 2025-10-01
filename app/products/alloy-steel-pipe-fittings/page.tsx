import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Alloy Steel Pipe Fittings | Dhanvika Global",
  description:
    "High-temperature alloy steel pipe fittings for power plants and petrochemical applications. P11, P22, P91, P92 grades with ASTM A234 compliance.",
  keywords: "alloy steel pipe fittings, P11 fittings, P22 fittings, P91 fittings, high temperature fittings, ASTM A234",
}

export default function AlloySteelPipeFittingsPage() {
  const grades = [
    {
      grade: "P11 (1.25Cr-0.5Mo)",
      description: "Low alloy steel for moderate temperature service",
      tempRange: "Up to +593°C",
      applications: "Power plants, refineries, moderate temperature piping",
      characteristics: "Good creep resistance and weldability",
    },
    {
      grade: "P22 (2.25Cr-1Mo)",
      description: "Chrome-molybdenum alloy steel",
      tempRange: "Up to +649°C",
      applications: "High temperature steam lines, petrochemical plants",
      characteristics: "Excellent high temperature strength",
    },
    {
      grade: "P91 (9Cr-1Mo-V)",
      description: "Modified 9% chromium steel",
      tempRange: "Up to +649°C",
      applications: "Ultra-supercritical power plants, advanced steam cycles",
      characteristics: "Superior creep strength and thermal fatigue resistance",
    },
    {
      grade: "P92 (9Cr-0.5Mo-1.8W-V-Nb)",
      description: "Advanced 9% chromium steel with tungsten",
      tempRange: "Up to +650°C",
      applications: "Next-generation power plants, high-efficiency boilers",
      characteristics: "Outstanding creep rupture strength",
    },
  ]

  const fittingTypes = [
    {
      type: "Elbows",
      description: "90°, 45°, 180° elbows for high-temperature applications",
      sizes: '1/2" to 24" NB',
      standards: "ASME B16.9, ASTM A234",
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
    "Power Generation Plants",
    "Petrochemical Refineries",
    "High Temperature Steam Systems",
    "Boiler and Superheater Applications",
    "Heat Exchanger Systems",
    "Hydrocarbon Processing",
    "Thermal Power Plants",
    "Chemical Processing Equipment",
    "High Pressure Steam Lines",
    "Industrial Furnace Applications",
  ]

  const heatTreatment = [
    {
      grade: "P11",
      condition: "Normalized and Tempered",
      temperature: "Normalize: 900-950°C, Temper: 650-700°C",
    },
    {
      grade: "P22",
      condition: "Normalized and Tempered",
      temperature: "Normalize: 900-950°C, Temper: 650-700°C",
    },
    {
      grade: "P91",
      condition: "Normalized and Tempered",
      temperature: "Normalize: 1040-1080°C, Temper: 730-780°C",
    },
    {
      grade: "P92",
      condition: "Normalized and Tempered",
      temperature: "Normalize: 1050-1080°C, Temper: 730-780°C",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Alloy Steel Pipe Fittings</h1>
            <p className="text-xl mb-8 text-blue-100">
              High-performance alloy steel pipe fittings engineered for extreme temperature and pressure applications in
              power generation and petrochemical industries.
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
            <TabsTrigger value="heat-treatment">Heat Treatment</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                  <CardDescription>Advanced alloy steel pipe fittings for high-temperature service</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Our alloy steel pipe fittings are specifically designed for high-temperature, high-pressure
                    applications. Manufactured from premium alloy steels including P11, P22, P91, and P92 grades with
                    superior creep resistance.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Size Range:</strong> 1/2" to 24" NB
                    </div>
                    <div>
                      <strong>Wall Thickness:</strong> SCH 10 to SCH XXS
                    </div>
                    <div>
                      <strong>Temperature Range:</strong> Up to +650°C
                    </div>
                    <div>
                      <strong>Standards:</strong> ASME B16.9, ASTM A234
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
                      Excellent high-temperature strength
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Superior creep resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Thermal fatigue resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Oxidation resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent weldability with proper procedures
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
                    <CardTitle className="text-blue-900 flex items-center gap-3">
                      {grade.grade}
                      <Badge variant="outline">{grade.tempRange}</Badge>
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
                        <h4 className="font-semibold mb-2">Characteristics:</h4>
                        <p className="text-sm text-gray-600">{grade.characteristics}</p>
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

          <TabsContent value="heat-treatment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Heat Treatment Requirements</CardTitle>
                <CardDescription>
                  Proper heat treatment is critical for alloy steel fittings performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {heatTreatment.map((treatment, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-blue-900">{treatment.grade}</h4>
                        <p className="text-sm text-gray-600">{treatment.condition}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{treatment.temperature}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Industry Applications</CardTitle>
                <CardDescription>
                  Alloy steel pipe fittings excel in high-temperature, high-pressure environments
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
                  <CardDescription>Typical composition for Grade P22</CardDescription>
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
                          <td className="p-2">0.05</td>
                          <td className="p-2">0.15</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Chromium</td>
                          <td className="p-2">2.0</td>
                          <td className="p-2">2.5</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Molybdenum</td>
                          <td className="p-2">0.87</td>
                          <td className="p-2">1.13</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Manganese</td>
                          <td className="p-2">0.30</td>
                          <td className="p-2">0.60</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mechanical Properties</CardTitle>
                  <CardDescription>Typical properties for Grade P22</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Tensile Strength:</span>
                      <span className="font-semibold">415 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Yield Strength:</span>
                      <span className="font-semibold">205 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Elongation:</span>
                      <span className="font-semibold">22% min</span>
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
            <h2 className="text-3xl font-bold mb-4">Need Alloy Steel Pipe Fittings?</h2>
            <p className="text-xl mb-6 text-blue-100">Get expert consultation for your high-temperature applications</p>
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
                <Link href="/metal-calculator">Weight Calculator</Link>
                
              </Button>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
