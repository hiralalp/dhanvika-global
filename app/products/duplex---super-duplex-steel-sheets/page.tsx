import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Download, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Duplex & Super Duplex Steel Sheets and Plates | Dhanvika Global",
  description:
    "Premium quality duplex and super duplex steel sheets and plates. High corrosion resistance, excellent mechanical properties. ASTM A240, ASME SA240 compliant.",
  keywords: "duplex steel sheets, super duplex steel plates, S32205, S32750, S32760, corrosion resistant sheets",
}

export default function DuplexSuperDuplexSteelSheetsPage() {
  const grades = [
    {
      grade: "S32205 (2205)",
      uns: "S32205",
      composition: "22Cr-5Ni-3Mo-N",
      pren: "35",
      applications: "Chemical processing, oil & gas, marine",
    },
    {
      grade: "S32750 (2507)",
      uns: "S32750",
      composition: "25Cr-7Ni-4Mo-N",
      pren: "42",
      applications: "Offshore, seawater systems, chemical plants",
    },
    {
      grade: "S32760 (Zeron 100)",
      uns: "S32760",
      composition: "25Cr-7Ni-3.5Mo-0.5W-N",
      pren: "42",
      applications: "Severe corrosive environments, FGD systems",
    },
    {
      grade: "S31803",
      uns: "S31803",
      composition: "22Cr-5Ni-3Mo-N",
      pren: "35",
      applications: "Pulp & paper, chemical processing",
    },
  ]

  const mechanicalProperties = [
    {
      grade: "S32205",
      tensileStrength: "620-880 MPa",
      yieldStrength: "450 MPa min",
      elongation: "25% min",
      hardness: "290 HB max",
    },
    {
      grade: "S32750",
      tensileStrength: "750-950 MPa",
      yieldStrength: "550 MPa min",
      elongation: "15% min",
      hardness: "310 HB max",
    },
    {
      grade: "S32760",
      tensileStrength: "750-950 MPa",
      yieldStrength: "550 MPa min",
      elongation: "15% min",
      hardness: "310 HB max",
    },
  ]

  const standards = ["ASTM A240 / ASME SA240", "ASTM A480", "EN 10088-2", "JIS G4305", "NACE MR0175", "NORSOK M-630"]

  const applications = [
    "Chemical and petrochemical processing",
    "Oil and gas production",
    "Marine and offshore structures",
    "Pulp and paper industry",
    "Desalination plants",
    "Heat exchangers",
    "Pressure vessels",
    "Storage tanks",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Duplex & Super Duplex Steel Sheets and Plates</h1>
            <p className="text-xl mb-8 text-blue-100">
              High-performance duplex and super duplex stainless steel sheets and plates offering exceptional corrosion
              resistance and superior mechanical properties for demanding applications.
            </p>
            <div className="flex flex-wrap gap-4">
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
                    Our duplex and super duplex steel sheets and plates combine the benefits of austenitic and ferritic
                    stainless steels, offering superior corrosion resistance, high strength, and excellent weldability.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Key Features:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Excellent corrosion resistance in chloride environments</li>
                      <li>• High strength-to-weight ratio</li>
                      <li>• Superior resistance to stress corrosion cracking</li>
                      <li>• Good weldability and formability</li>
                      <li>• Cost-effective alternative to super austenitic grades</li>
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
                      <p className="text-sm text-gray-600">0.5mm to 100mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Width Range:</h4>
                      <p className="text-sm text-gray-600">1000mm to 2500mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Length Range:</h4>
                      <p className="text-sm text-gray-600">2000mm to 12000mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Surface Finish:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">2B</Badge>
                        <Badge variant="outline">BA</Badge>
                        <Badge variant="outline">No.1</Badge>
                        <Badge variant="outline">No.4</Badge>
                        <Badge variant="outline">HL</Badge>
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
                <CardDescription>Comprehensive range of duplex and super duplex steel grades</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>UNS</TableHead>
                      <TableHead>Composition</TableHead>
                      <TableHead>PREN</TableHead>
                      <TableHead>Primary Applications</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grades.map((grade, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{grade.grade}</TableCell>
                        <TableCell>{grade.uns}</TableCell>
                        <TableCell>{grade.composition}</TableCell>
                        <TableCell>{grade.pren}</TableCell>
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
                      <TableHead>Tensile Strength</TableHead>
                      <TableHead>Yield Strength</TableHead>
                      <TableHead>Elongation</TableHead>
                      <TableHead>Hardness</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mechanicalProperties.map((prop, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{prop.grade}</TableCell>
                        <TableCell>{prop.tensileStrength}</TableCell>
                        <TableCell>{prop.yieldStrength}</TableCell>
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
                      <li>• Chloride stress corrosion cracking</li>
                      <li>• Pitting and crevice corrosion</li>
                      <li>• General corrosion in acidic environments</li>
                      <li>• Erosion corrosion</li>
                      <li>• Fatigue corrosion</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Temperature Limits:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Service temperature: -50°C to +300°C</li>
                      <li>• Sigma phase formation: 600-1000°C</li>
                      <li>• Recommended annealing: 1020-1100°C</li>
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
                      <h4 className="font-semibold mb-2">Oil & Gas:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Offshore platforms, subsea equipment, flowlines, risers, wellhead equipment
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Chemical Processing:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Reactor vessels, heat exchangers, storage tanks, piping systems
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Marine:</h4>
                      <p className="text-sm text-gray-600">
                        Ship hulls, propeller shafts, seawater systems, ballast tanks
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
                      <span className="text-sm">ISO 9001:2015 Certified</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">PED 2014/68/EU Compliant</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">NACE MR0175 Approved</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">CE Marked Products</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Need Duplex & Super Duplex Steel Sheets?</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get competitive quotes for high-quality duplex and super duplex steel sheets and plates. Our technical
                team is ready to assist with material selection and specifications.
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
