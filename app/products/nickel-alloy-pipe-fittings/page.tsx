import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Nickel Alloy Pipe Fittings | Dhanvika Global",
  description:
    "Premium nickel alloy pipe fittings for extreme environments. Nickel 200/201, Alloy 400, 600, 625, 686 grades with superior corrosion resistance.",
  keywords:
    "nickel alloy pipe fittings, Nickel 200 fittings, Alloy 400 fittings, Alloy 600 fittings, corrosion resistant fittings",
}

export default function NickelAlloyPipeFittingsPage() {
  const grades = [
    {
      grade: "Nickel 200/201",
      description: "Commercially pure nickel",
      tempRange: "Up to +315°C",
      applications: "Caustic soda production, food processing, electronics",
      corrosionResistance: "Excellent resistance to caustic alkalis",
    },
    {
      grade: "Alloy 400 (Monel 400)",
      description: "Nickel-copper alloy",
      tempRange: "Up to +480°C",
      applications: "Marine environments, chemical processing, oil refining",
      corrosionResistance: "Outstanding resistance to seawater and acids",
    },
    {
      grade: "Alloy 600 (Inconel 600)",
      description: "Nickel-chromium alloy",
      tempRange: "Up to +1095°C",
      applications: "High temperature applications, nuclear reactors",
      corrosionResistance: "Excellent high-temperature oxidation resistance",
    },
    {
      grade: "Alloy 625 (Inconel 625)",
      description: "Nickel-chromium-molybdenum alloy",
      tempRange: "Up to +980°C",
      applications: "Aerospace, marine, chemical processing",
      corrosionResistance: "Superior resistance to pitting and crevice corrosion",
    },
  ]

  const fittingTypes = [
    {
      type: "Elbows",
      description: "90°, 45°, 180° elbows for corrosive environments",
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
    "Chemical Processing Equipment",
    "Aerospace Applications",
    "Nuclear Power Plants",
    "Marine and Offshore",
    "High Temperature Furnaces",
    "Pollution Control Equipment",
    "Heat Treatment Applications",
    "Petrochemical Processing",
    "Food Processing Industry",
    "Electronics Manufacturing",
  ]

  const advantages = [
    {
      title: "Corrosion Resistance",
      description: "Exceptional resistance to various corrosive media",
    },
    {
      title: "High Temperature Strength",
      description: "Maintains strength at elevated temperatures",
    },
    {
      title: "Oxidation Resistance",
      description: "Superior resistance to high-temperature oxidation",
    },
    {
      title: "Thermal Stability",
      description: "Excellent thermal cycling performance",
    },
    {
      title: "Fabricability",
      description: "Good formability and weldability",
    },
    {
      title: "Long Service Life",
      description: "Extended service life in harsh environments",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nickel Alloy Pipe Fittings</h1>
            <p className="text-xl mb-8 text-blue-100">
              Premium nickel alloy pipe fittings engineered for the most demanding corrosive and high-temperature
              environments. Unmatched performance and reliability.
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
                  <CardDescription>Premium nickel alloy pipe fittings for extreme environments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Our nickel alloy pipe fittings are manufactured from the finest nickel-based superalloys, providing
                    unmatched corrosion resistance and high-temperature performance for the most challenging industrial
                    applications.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Size Range:</strong> 1/2" to 12" NB
                    </div>
                    <div>
                      <strong>Wall Thickness:</strong> SCH 5S to SCH XXS
                    </div>
                    <div>
                      <strong>Temperature Range:</strong> Up to +1095°C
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
                      Exceptional corrosion resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      High-temperature strength retention
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Oxidation and scaling resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent thermal shock resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Superior fabricability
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
                <CardDescription>Nickel alloy pipe fittings excel in the most demanding environments</CardDescription>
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
                  <CardDescription>Typical composition for Alloy 600</CardDescription>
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
                          <td className="p-2">72.0</td>
                          <td className="p-2">-</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Chromium</td>
                          <td className="p-2">14.0</td>
                          <td className="p-2">17.0</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Iron</td>
                          <td className="p-2">6.0</td>
                          <td className="p-2">10.0</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Carbon</td>
                          <td className="p-2">-</td>
                          <td className="p-2">0.15</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mechanical Properties</CardTitle>
                  <CardDescription>Typical properties for Alloy 600</CardDescription>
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
                      <span className="font-semibold">30% min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hardness:</span>
                      <span className="font-semibold">192 HB max</span>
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
            <h2 className="text-3xl font-bold mb-4">Need Nickel Alloy Pipe Fittings?</h2>
            <p className="text-xl mb-6 text-blue-100">
              Get expert consultation for your extreme environment applications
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
                <Link href="metal-calculator">Weight Calculator</Link>
                
              </Button>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
