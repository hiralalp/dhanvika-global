import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Carbon Steel Pipe Fittings | Dhanvika Global",
  description:
    "High-quality carbon steel pipe fittings for industrial applications. ASTM A234 WPB, WPBW grades with ASME B16.9 compliance for oil, gas, and power industries.",
  keywords: "carbon steel pipe fittings, ASTM A234 WPB fittings, carbon steel elbows, carbon steel tees, ASME B16.9",
}

export default function CarbonSteelPipeFittingsPage() {
  const grades = [
    {
      grade: "ASTM A234 WPB",
      description: "Standard carbon steel for moderate temperature service",
      tempRange: "-29°C to +427°C",
      applications: "General piping systems, oil & gas, power plants",
      characteristics: "Good weldability and formability",
    },
    {
      grade: "ASTM A234 WPBW",
      description: "Carbon steel with improved notch toughness",
      tempRange: "-46°C to +427°C",
      applications: "Low temperature service, arctic conditions",
      characteristics: "Enhanced impact properties at low temperatures",
    },
    {
      grade: "ASTM A234 WPC",
      description: "Carbon steel for high temperature service",
      tempRange: "Up to +538°C",
      applications: "High temperature piping, steam systems",
      characteristics: "Good high temperature strength",
    },
    {
      grade: "MSS SP-75 WPHY",
      description: "High strength carbon steel",
      tempRange: "-46°C to +427°C",
      applications: "High pressure applications, transmission pipelines",
      characteristics: "Higher yield strength than WPB",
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
    "Oil and Gas Pipelines",
    "Power Generation Plants",
    "Petrochemical Refineries",
    "Water Treatment Facilities",
    "Steam Distribution Systems",
    "HVAC Systems",
    "Industrial Process Piping",
    "Fire Protection Systems",
    "Compressed Air Systems",
    "General Industrial Applications",
  ]

  const coatings = [
    {
      type: "Black Oxide",
      description: "Standard mill finish for indoor applications",
    },
    {
      type: "Galvanized",
      description: "Hot-dip galvanized for corrosion protection",
    },
    {
      type: "Epoxy Coating",
      description: "Fusion bonded epoxy for enhanced protection",
    },
    {
      type: "3PE Coating",
      description: "Three-layer polyethylene for buried applications",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Carbon Steel Pipe Fittings</h1>
            <p className="text-xl mb-8 text-blue-100">
              Reliable carbon steel pipe fittings for industrial applications. ASTM A234 grades with proven performance
              in oil, gas, and power industries.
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
            <TabsTrigger value="coatings">Coatings</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                  <CardDescription>Comprehensive range of carbon steel pipe fittings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Our carbon steel pipe fittings are manufactured to ASTM A234 standards, providing reliable
                    performance in industrial piping systems. Available in various grades to suit different temperature
                    and pressure requirements.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Size Range:</strong> 1/2" to 48" NB
                    </div>
                    <div>
                      <strong>Wall Thickness:</strong> SCH 10 to SCH XXS
                    </div>
                    <div>
                      <strong>End Connections:</strong> Butt Weld, Socket Weld, Threaded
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
                      Cost-effective solution
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent weldability
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      High strength and durability
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Wide temperature range
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Various coating options available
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

          <TabsContent value="coatings" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {coatings.map((coating, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{coating.type}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">{coating.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Industry Applications</CardTitle>
                <CardDescription>Carbon steel pipe fittings serve diverse industrial applications</CardDescription>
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
                  <CardDescription>Typical composition for ASTM A234 WPB</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Element</th>
                          <th className="text-left p-2">Max</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-2">Carbon</td>
                          <td className="p-2">0.30</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Manganese</td>
                          <td className="p-2">0.29-1.06</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Phosphorus</td>
                          <td className="p-2">0.05</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Sulfur</td>
                          <td className="p-2">0.058</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Silicon</td>
                          <td className="p-2">0.10</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mechanical Properties</CardTitle>
                  <CardDescription>Typical properties for ASTM A234 WPB</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Tensile Strength:</span>
                      <span className="font-semibold">415 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Yield Strength:</span>
                      <span className="font-semibold">240 MPa min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Elongation:</span>
                      <span className="font-semibold">22% min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hardness:</span>
                      <span className="font-semibold">187 HB max</span>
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
            <h2 className="text-3xl font-bold mb-4">Need Carbon Steel Pipe Fittings?</h2>
            <p className="text-xl mb-6 text-blue-100">Get competitive quotes for your industrial piping requirements</p>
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
