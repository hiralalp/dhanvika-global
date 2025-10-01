import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Download, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Monel Sheets and Plates | Dhanvika Global",
  description:
    "Premium Monel 400 and Monel K-500 sheets and plates. Excellent corrosion resistance in marine environments. Superior strength and durability.",
  keywords: "monel sheets, monel plates, Monel 400, Monel K-500, marine applications, corrosion resistant",
}

export default function MonelSheetsPlatesPage() {
  const grades = [
    {
      grade: "Monel 400",
      uns: "N04400",
      composition: "67Ni-30Cu-1.4Fe",
      applications: "Marine, chemical processing, oil refining",
      characteristics: "Excellent corrosion resistance",
    },
    {
      grade: "Monel K-500",
      uns: "N05500",
      composition: "66Ni-29.5Cu-2.7Al-0.6Ti",
      applications: "Pump shafts, valve trim, springs",
      characteristics: "Age-hardenable, high strength",
    },
    {
      grade: "Monel R-405",
      uns: "N04405",
      composition: "67Ni-30Cu-0.025S",
      applications: "Screw machine products",
      characteristics: "Free-machining grade",
    },
  ]

  const mechanicalProperties = [
    {
      grade: "Monel 400",
      condition: "Annealed",
      yieldStrength: "170-345 MPa",
      tensileStrength: "480-620 MPa",
      elongation: "35% min",
      hardness: "110-200 HB",
    },
    {
      grade: "Monel K-500",
      condition: "Age Hardened",
      yieldStrength: "520-795 MPa",
      tensileStrength: "795-1035 MPa",
      elongation: "15% min",
      hardness: "250-350 HB",
    },
    {
      grade: "Monel K-500",
      condition: "Annealed",
      yieldStrength: "275-415 MPa",
      tensileStrength: "620-795 MPa",
      elongation: "25% min",
      hardness: "150-250 HB",
    },
  ]

  const standards = [
    "ASTM B127",
    "ASTM B164",
    "ASTM B165",
    "ASME SB127",
    "ASME SB164",
    "UNS N04400",
    "UNS N05500",
    "DIN 2.4360",
    "DIN 2.4375",
  ]

  const applications = [
    "Marine and offshore applications",
    "Chemical and petrochemical processing",
    "Oil and gas production equipment",
    "Pump and valve components",
    "Heat exchanger tubing",
    "Propeller shafts and marine hardware",
    "Crude petroleum stills",
    "Gasoline and freshwater tanks",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-cyan-900 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Monel Sheets and Plates</h1>
            <p className="text-xl mb-8 text-cyan-100">
              Premium Monel alloy sheets and plates offering exceptional corrosion resistance in marine environments,
              superior strength, and excellent fabricability for demanding applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-cyan-900"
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
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="grades">Grades & Specs</TabsTrigger>
            <TabsTrigger value="properties">Properties</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="standards">Standards</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    Product Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Monel alloys are nickel-copper alloys known for their exceptional corrosion resistance, particularly
                    in marine environments. Our Monel sheets and plates offer superior performance in seawater and other
                    corrosive media.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Key Features:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Outstanding corrosion resistance in seawater</li>
                      <li>• Excellent resistance to stress corrosion cracking</li>
                      <li>• Good mechanical properties at elevated temperatures</li>
                      <li>• Superior resistance to hydrofluoric acid</li>
                      <li>• Non-magnetic properties</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Available Sizes & Forms</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Thickness Range:</h4>
                      <p className="text-sm text-gray-600">0.5mm to 50mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Width Range:</h4>
                      <p className="text-sm text-gray-600">1000mm to 2000mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Length Range:</h4>
                      <p className="text-sm text-gray-600">2000mm to 6000mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Condition:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Annealed</Badge>
                        <Badge variant="outline">Hot Rolled</Badge>
                        <Badge variant="outline">Cold Rolled</Badge>
                        <Badge variant="outline">Age Hardened</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="grades" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Grades</CardTitle>
                <CardDescription>
                  Comprehensive range of Monel alloy grades for marine and chemical applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>UNS</TableHead>
                      <TableHead>Composition</TableHead>
                      <TableHead>Characteristics</TableHead>
                      <TableHead>Primary Applications</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grades.map((grade, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{grade.grade}</TableCell>
                        <TableCell>{grade.uns}</TableCell>
                        <TableCell>{grade.composition}</TableCell>
                        <TableCell>{grade.characteristics}</TableCell>
                        <TableCell>{grade.applications}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="properties" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Mechanical Properties</CardTitle>
                <CardDescription>Typical mechanical properties at room temperature</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Yield Strength</TableHead>
                      <TableHead>Tensile Strength</TableHead>
                      <TableHead>Elongation</TableHead>
                      <TableHead>Hardness</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mechanicalProperties.map((prop, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{prop.grade}</TableCell>
                        <TableCell>{prop.condition}</TableCell>
                        <TableCell>{prop.yieldStrength}</TableCell>
                        <TableCell>{prop.tensileStrength}</TableCell>
                        <TableCell>{prop.elongation}</TableCell>
                        <TableCell>{prop.hardness}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Corrosion Resistance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Excellent Resistance To:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Seawater and marine environments</li>
                      <li>• Hydrofluoric acid</li>
                      <li>• Sulfuric acid (dilute)</li>
                      <li>• Alkaline solutions</li>
                      <li>• Atmospheric corrosion</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Temperature Limits:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Service temperature: -195°C to +480°C</li>
                      <li>• Excellent low-temperature toughness</li>
                      <li>• Maintains strength at elevated temperatures</li>
                      <li>• No brittleness at cryogenic temperatures</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Industry Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {applications.map((app, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{app}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Specific Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Marine Applications:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Propeller shafts, pump impellers, seawater piping, marine hardware, boat hulls
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Chemical Processing:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        HF alkylation units, crude petroleum stills, process vessels, heat exchangers
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Oil & Gas:</h4>
                      <p className="text-sm text-gray-600">
                        Offshore platforms, subsea equipment, wellhead components, flowlines
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="standards" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Manufacturing Standards</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {standards.map((standard, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{standard}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quality Certifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">NACE MR0175 Approved</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">ABS Type Approved</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">DNV GL Certified</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Lloyd's Register Approved</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Need Monel Sheets & Plates?</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get competitive quotes for premium Monel alloy sheets and plates. Our marine materials specialists can
                help you select the right grade for your seawater application.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-5 w-5" />
                  <Link href="/contact">Get Quote Now</Link>
                  
                </Button>
                
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
