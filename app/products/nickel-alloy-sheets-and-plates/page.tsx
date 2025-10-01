import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Download, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Nickel Alloy Sheets and Plates | Dhanvika Global",
  description:
    "Premium nickel alloy sheets and plates. Nickel 200/201, Alloy 400, 600, 625, 718. Exceptional corrosion resistance and high-temperature performance.",
  keywords: "nickel alloy sheets, nickel alloy plates, Nickel 200, Alloy 400, Alloy 600, Alloy 625, Alloy 718",
}

export default function NickelAlloySheetsPlatesPage() {
  const grades = [
    {
      grade: "Nickel 200",
      uns: "N02200",
      composition: "99.0% Ni min",
      tempRange: "Up to 315°C",
      applications: "Chemical processing, electronics",
    },
    {
      grade: "Nickel 201",
      uns: "N02201",
      composition: "99.0% Ni min (Low C)",
      tempRange: "Up to 315°C",
      applications: "High-temperature applications",
    },
    {
      grade: "Alloy 400 (Monel)",
      uns: "N04400",
      composition: "67Ni-30Cu",
      tempRange: "Up to 480°C",
      applications: "Marine, chemical processing",
    },
    {
      grade: "Alloy 600 (Inconel)",
      uns: "N06600",
      composition: "76Ni-15.5Cr-8Fe",
      tempRange: "Up to 1095°C",
      applications: "High-temperature oxidizing",
    },
    {
      grade: "Alloy 625 (Inconel)",
      uns: "N06625",
      composition: "61Ni-21.5Cr-9Mo-3.6Nb",
      tempRange: "Up to 980°C",
      applications: "Aerospace, marine, chemical",
    },
  ]

  const mechanicalProperties = [
    {
      grade: "Nickel 200",
      yieldStrength: "103-310 MPa",
      tensileStrength: "380-620 MPa",
      elongation: "47% min",
      hardness: "120-200 HB",
    },
    {
      grade: "Alloy 400",
      yieldStrength: "170-345 MPa",
      tensileStrength: "480-620 MPa",
      elongation: "35% min",
      hardness: "110-200 HB",
    },
    {
      grade: "Alloy 600",
      yieldStrength: "240-345 MPa",
      tensileStrength: "550-750 MPa",
      elongation: "30% min",
      hardness: "150-250 HB",
    },
    {
      grade: "Alloy 625",
      yieldStrength: "415 MPa min",
      tensileStrength: "830 MPa min",
      elongation: "30% min",
      hardness: "200-300 HB",
    },
  ]

  const standards = [
    "ASTM B162",
    "ASTM B168",
    "ASTM B443",
    "ASTM B564",
    "ASME SB162",
    "ASME SB168",
    "UNS N02200",
    "UNS N04400",
    "UNS N06600",
    "UNS N06625",
  ]

  const applications = [
    "Chemical and petrochemical processing",
    "Aerospace and gas turbine components",
    "Marine and offshore applications",
    "Nuclear power generation",
    "Electronics and electrical components",
    "High-temperature furnace parts",
    "Corrosive environment equipment",
    "Heat treatment fixtures",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nickel Alloy Sheets and Plates</h1>
            <p className="text-xl mb-8 text-emerald-100">
              Premium nickel alloy sheets and plates offering exceptional corrosion resistance, high-temperature
              performance, and superior mechanical properties for demanding applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-emerald-900"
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
                    Our nickel alloy sheets and plates provide exceptional performance in extreme environments, offering
                    superior corrosion resistance, high-temperature strength, and excellent fabricability.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Key Features:</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Outstanding corrosion resistance</li>
                      <li>• Excellent high-temperature properties</li>
                      <li>• Superior oxidation resistance</li>
                      <li>• Good mechanical properties at elevated temperatures</li>
                      <li>• Excellent fabricability and weldability</li>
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
                      <p className="text-sm text-gray-600">2000mm to 6000mm</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Surface Finish:</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Hot Rolled</Badge>
                        <Badge variant="outline">Cold Rolled</Badge>
                        <Badge variant="outline">Annealed</Badge>
                        <Badge variant="outline">Pickled</Badge>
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
                <CardDescription>Comprehensive range of nickel alloy grades for extreme environments</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>UNS</TableHead>
                      <TableHead>Composition</TableHead>
                      <TableHead>Temp Range</TableHead>
                      <TableHead>Primary Applications</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grades.map((grade, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{grade.grade}</TableCell>
                        <TableCell>{grade.uns}</TableCell>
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
                <CardTitle>Corrosion Resistance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Excellent Resistance To:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Hydrochloric and sulfuric acids</li>
                      <li>• Alkaline solutions</li>
                      <li>• Seawater and chloride environments</li>
                      <li>• High-temperature oxidation</li>
                      <li>• Stress corrosion cracking</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Temperature Performance:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Nickel 200/201: Up to 315°C</li>
                      <li>• Alloy 400: Up to 480°C</li>
                      <li>• Alloy 600: Up to 1095°C</li>
                      <li>• Alloy 625: Up to 980°C</li>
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
                      <h4 className="font-semibold mb-2">Nickel 200/201:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Chemical processing equipment, electronics, food processing, caustic handling
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Alloy 400:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Marine applications, chemical processing, oil refining, valve trim
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Alloy 600/625:</h4>
                      <p className="text-sm text-gray-600">
                        Aerospace components, gas turbines, nuclear reactors, heat exchangers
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
                      <span className="text-sm">AMS Specifications</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">ASME Code Approved</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Nuclear Grade Available</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Need Nickel Alloy Sheets & Plates?</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get competitive quotes for premium nickel alloy sheets and plates. Our materials experts can help you
                select the right alloy for your extreme environment application.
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
