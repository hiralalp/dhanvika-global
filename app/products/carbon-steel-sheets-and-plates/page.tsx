import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Download, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Carbon Steel Sheets and Plates | Dhanvika Global",
  description:
    "High-quality carbon steel sheets and plates. ASTM A36, A572, A516 grades available. Structural and pressure vessel applications.",
  keywords: "carbon steel sheets, carbon steel plates, A36, A572, A516, structural steel, pressure vessel steel",
}

export default function CarbonSteelSheetsPlatesPage() {
  const grades = [
    {
      grade: "ASTM A36",
      specification: "A36/A36M",
      yieldStrength: "250 MPa min",
      tensileStrength: "400-550 MPa",
      applications: "Structural applications, general construction",
    },
    {
      grade: "ASTM A572 Gr.50",
      specification: "A572/A572M",
      yieldStrength: "345 MPa min",
      tensileStrength: "450 MPa min",
      applications: "High-strength structural applications",
    },
    {
      grade: "ASTM A516 Gr.70",
      specification: "A516/A516M",
      yieldStrength: "260 MPa min",
      tensileStrength: "485-620 MPa",
      applications: "Pressure vessels, boilers",
    },
    {
      grade: "ASTM A283 Gr.C",
      specification: "A283/A283M",
      yieldStrength: "205 MPa min",
      tensileStrength: "380-515 MPa",
      applications: "Low and intermediate tensile strength",
    },
  ]

  const mechanicalProperties = [
    {
      grade: "A36",
      yieldStrength: "250 MPa",
      tensileStrength: "400-550 MPa",
      elongation: "20% min",
      charpyImpact: "N/A",
    },
    {
      grade: "A572 Gr.50",
      yieldStrength: "345 MPa",
      tensileStrength: "450 MPa min",
      elongation: "18% min",
      charpyImpact: "27J at 21°C",
    },
    {
      grade: "A516 Gr.70",
      yieldStrength: "260 MPa",
      tensileStrength: "485-620 MPa",
      elongation: "17% min",
      charpyImpact: "27J at 0°C",
    },
  ]

  const standards = [
    "ASTM A36/A36M",
    "ASTM A572/A572M",
    "ASTM A516/A516M",
    "ASTM A283/A283M",
    "ASME SA36",
    "ASME SA572",
    "ASME SA516",
    "EN 10025",
    "JIS G3101",
    "IS 2062",
  ]

  const applications = [
    "Structural construction and buildings",
    "Bridges and infrastructure",
    "Pressure vessels and boilers",
    "Storage tanks and containers",
    "Heavy machinery and equipment",
    "Shipbuilding and marine structures",
    "General fabrication work",
    "Industrial equipment frames",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Carbon Steel Sheets and Plates</h1>
            <p className="text-xl mb-8 text-gray-100">
              Premium quality carbon steel sheets and plates for structural, pressure vessel, and general engineering
              applications. Available in various grades and specifications.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-gray-900"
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
                    Our carbon steel sheets and plates are manufactured to the highest quality standards, offering
                    excellent strength, durability, and cost-effectiveness for a wide range of applications.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Key Features:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Excellent strength-to-weight ratio</li>
                      <li>• Good weldability and formability</li>
                      <li>• Cost-effective solution</li>
                      <li>• Wide range of thicknesses available</li>
                      <li>• Consistent quality and dimensional accuracy</li>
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
                      <p className="text-sm text-gray-600">1.5mm to 200mm</p>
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
                      <h4 className="font-semibold mb-2">Surface Condition:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Hot Rolled</Badge>
                        <Badge variant="outline">Cold Rolled</Badge>
                        <Badge variant="outline">Pickled</Badge>
                        <Badge variant="outline">Shot Blasted</Badge>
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
                <CardDescription>Comprehensive range of carbon steel grades for various applications</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>Specification</TableHead>
                      <TableHead>Yield Strength</TableHead>
                      <TableHead>Tensile Strength</TableHead>
                      <TableHead>Primary Applications</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grades.map((grade, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{grade.grade}</TableCell>
                        <TableCell>{grade.specification}</TableCell>
                        <TableCell>{grade.yieldStrength}</TableCell>
                        <TableCell>{grade.tensileStrength}</TableCell>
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
                      <TableHead>Charpy Impact</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mechanicalProperties.map((prop, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{prop.grade}</TableCell>
                        <TableCell>{prop.yieldStrength}</TableCell>
                        <TableCell>{prop.tensileStrength}</TableCell>
                        <TableCell>{prop.elongation}</TableCell>
                        <TableCell>{prop.charpyImpact}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Chemical Composition Limits (%)</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>C</TableHead>
                      <TableHead>Mn</TableHead>
                      <TableHead>P</TableHead>
                      <TableHead>S</TableHead>
                      <TableHead>Si</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">A36</TableCell>
                      <TableCell>0.26 max</TableCell>
                      <TableCell>0.80 max</TableCell>
                      <TableCell>0.04 max</TableCell>
                      <TableCell>0.05 max</TableCell>
                      <TableCell>0.40 max</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">A572 Gr.50</TableCell>
                      <TableCell>0.23 max</TableCell>
                      <TableCell>1.35 max</TableCell>
                      <TableCell>0.04 max</TableCell>
                      <TableCell>0.05 max</TableCell>
                      <TableCell>0.40 max</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">A516 Gr.70</TableCell>
                      <TableCell>0.31 max</TableCell>
                      <TableCell>0.85-1.20</TableCell>
                      <TableCell>0.035 max</TableCell>
                      <TableCell>0.035 max</TableCell>
                      <TableCell>0.13-0.45</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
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
                      <h4 className="font-semibold mb-2">ASTM A36:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        General structural purposes, buildings, bridges, transmission towers
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">ASTM A572:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        High-strength structural applications, heavy construction equipment
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">ASTM A516:</h4>
                      <p className="text-sm text-gray-600">Pressure vessels, boilers, heat exchangers, storage tanks</p>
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
                  <div className="grid grid-cols-2 gap-3">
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
                  <CardTitle>Quality Assurance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Mill Test Certificates (MTC)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Third-party inspection available</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Dimensional inspection reports</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Material traceability</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Need Carbon Steel Sheets & Plates?</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get competitive quotes for high-quality carbon steel sheets and plates. Our technical team can help you
                select the right grade for your application.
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
