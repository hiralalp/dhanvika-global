import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Download, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Alloy Steel Sheets and Plates | Dhanvika Global",
  description:
    "High-performance alloy steel sheets and plates. P11, P22, P91, P92 grades for high-temperature applications. Power generation and petrochemical industries.",
  keywords: "alloy steel sheets, alloy steel plates, P11, P22, P91, P92, high temperature steel, power generation",
}

export default function AlloySteelSheetsPlatesPage() {
  const grades = [
    {
      grade: "P11 (1.25Cr-0.5Mo)",
      specification: "ASTM A387 Gr.11",
      tempRange: "Up to 593°C",
      applications: "Pressure vessels, heat exchangers",
      composition: "1.25Cr-0.5Mo",
    },
    {
      grade: "P22 (2.25Cr-1Mo)",
      specification: "ASTM A387 Gr.22",
      tempRange: "Up to 649°C",
      applications: "Boiler tubes, pressure vessels",
      composition: "2.25Cr-1Mo",
    },
    {
      grade: "P91 (9Cr-1Mo-V)",
      specification: "ASTM A387 Gr.91",
      tempRange: "Up to 649°C",
      applications: "Power plant boilers, steam lines",
      composition: "9Cr-1Mo-V-Nb",
    },
    {
      grade: "P92 (9Cr-0.5Mo)",
      specification: "ASTM A387 Gr.92",
      tempRange: "Up to 650°C",
      applications: "Advanced power plants, headers",
      composition: "9Cr-0.5Mo-W-V-Nb",
    },
  ]

  const mechanicalProperties = [
    {
      grade: "P11",
      yieldStrength: "205 MPa min",
      tensileStrength: "415-585 MPa",
      elongation: "18% min",
      hardness: "163-217 HB",
    },
    {
      grade: "P22",
      yieldStrength: "205 MPa min",
      tensileStrength: "415-585 MPa",
      elongation: "18% min",
      hardness: "163-217 HB",
    },
    {
      grade: "P91",
      yieldStrength: "415 MPa min",
      tensileStrength: "585-760 MPa",
      elongation: "18% min",
      hardness: "200-250 HB",
    },
    {
      grade: "P92",
      yieldStrength: "440 MPa min",
      tensileStrength: "620-850 MPa",
      elongation: "17% min",
      hardness: "200-265 HB",
    },
  ]

  const standards = [
    "ASTM A387/A387M",
    "ASTM A542/A542M",
    "ASME SA387",
    "ASME SA542",
    "EN 10028-2",
    "JIS G3118",
    "DIN 17155",
    "BS 1501",
  ]

  const applications = [
    "Power generation boilers and headers",
    "Petrochemical pressure vessels",
    "Oil refinery equipment",
    "High-temperature steam lines",
    "Heat exchangers and condensers",
    "Chemical processing equipment",
    "Thermal power plant components",
    "Industrial furnace construction",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-900 to-red-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Alloy Steel Sheets and Plates</h1>
            <p className="text-xl mb-8 text-orange-100">
              High-performance alloy steel sheets and plates designed for elevated temperature and pressure applications
              in power generation and petrochemical industries.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-orange-900"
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
                    Our alloy steel sheets and plates are specifically designed for high-temperature and high-pressure
                    applications, offering superior creep resistance and thermal stability.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Key Features:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Excellent high-temperature strength</li>
                      <li>• Superior creep and rupture resistance</li>
                      <li>• Good oxidation resistance</li>
                      <li>• Enhanced thermal conductivity</li>
                      <li>• Proven performance in power plants</li>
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
                      <p className="text-sm text-gray-600">5mm to 150mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Width Range:</h4>
                      <p className="text-sm text-gray-600">1000mm to 3000mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Length Range:</h4>
                      <p className="text-sm text-gray-600">2000mm to 12000mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Heat Treatment:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Normalized</Badge>
                        <Badge variant="outline">Tempered</Badge>
                        <Badge variant="outline">PWHT</Badge>
                        <Badge variant="outline">Stress Relieved</Badge>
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
                  Comprehensive range of alloy steel grades for high-temperature applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>Specification</TableHead>
                      <TableHead>Composition</TableHead>
                      <TableHead>Temp Range</TableHead>
                      <TableHead>Primary Applications</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grades.map((grade, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{grade.grade}</TableCell>
                        <TableCell>{grade.specification}</TableCell>
                        <TableCell>{grade.composition}</TableCell>
                        <TableCell>{grade.tempRange}</TableCell>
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
                <CardTitle>High-Temperature Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Creep Resistance:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• P11: Good up to 593°C (1100°F)</li>
                      <li>• P22: Excellent up to 649°C (1200°F)</li>
                      <li>• P91: Superior up to 649°C (1200°F)</li>
                      <li>• P92: Advanced up to 650°C (1202°F)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Thermal Properties:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Enhanced thermal conductivity</li>
                      <li>• Low thermal expansion coefficient</li>
                      <li>• Good oxidation resistance</li>
                      <li>• Stable microstructure at high temperatures</li>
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
                  <CardTitle>Grade-Specific Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">P11 & P22:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Conventional power plants, oil refineries, moderate temperature pressure vessels
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">P91:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Advanced power plants, supercritical boilers, high-temperature steam lines
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">P92:</h4>
                      <p className="text-sm text-gray-600">
                        Ultra-supercritical power plants, advanced steam generators, headers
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
                      <span className="text-sm">ASME 'U' & 'U2' Stamp</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">PED 2014/68/EU Compliant</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">IBR Approved</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">NORSOK M-630 Approved</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Need Alloy Steel Sheets & Plates?</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get competitive quotes for high-performance alloy steel sheets and plates. Our metallurgical experts can
                help you select the right grade for your high-temperature application.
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
