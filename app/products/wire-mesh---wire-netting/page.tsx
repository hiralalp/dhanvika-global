import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Calculator, FileText, Phone, Mail } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Wire Mesh & Wire Netting - Stainless Steel, Galvanized, PVC Coated | Dhanvika Global",
  description:
    "High-quality wire mesh and wire netting in various materials and specifications. Perfect for filtration, security, architectural, and industrial applications.",
  keywords:
    "wire mesh, wire netting, stainless steel mesh, galvanized mesh, welded mesh, woven mesh, expanded metal, perforated sheets",
}

export default function WireMeshNettingPage() {
  const meshTypes = [
    {
      name: "Welded Wire Mesh",
      description: "Precision welded intersections for strength and durability",
      applications: ["Security fencing", "Concrete reinforcement", "Animal enclosures", "Industrial screening"],
      materials: ["Stainless Steel", "Galvanized Steel", "PVC Coated"],
    },
    {
      name: "Woven Wire Mesh",
      description: "Interwoven wires for flexible and fine filtration",
      applications: ["Filtration", "Sieving", "Separation", "Architectural"],
      materials: ["Stainless Steel", "Brass", "Copper", "Galvanized Steel"],
    },
    {
      name: "Expanded Metal Mesh",
      description: "Cut and stretched metal for maximum strength-to-weight ratio",
      applications: ["Walkways", "Security screens", "Ventilation", "Decorative panels"],
      materials: ["Stainless Steel", "Aluminum", "Carbon Steel", "Galvanized Steel"],
    },
    {
      name: "Perforated Sheets",
      description: "Precision punched holes for controlled flow and aesthetics",
      applications: ["Acoustic panels", "Ventilation", "Decorative facades", "Filtration"],
      materials: ["Stainless Steel", "Aluminum", "Galvanized Steel", "Brass"],
    },
  ]

  const specifications = [
    {
      property: "Wire Diameter",
      value: "0.5mm to 6mm",
    },
    {
      property: "Mesh Size",
      value: "2mm to 100mm",
    },
    {
      property: "Sheet Size",
      value: "1m x 2m to 2m x 4m",
    },
    {
      property: "Roll Width",
      value: "0.5m to 2m",
    },
    {
      property: "Roll Length",
      value: "Up to 30 meters",
    },
    {
      property: "Thickness",
      value: "0.5mm to 10mm",
    },
  ]

  const materials = [
    {
      name: "Stainless Steel 304",
      properties: ["Corrosion resistant", "Food grade", "Easy to clean", "Non-magnetic"],
      applications: ["Food processing", "Chemical industry", "Marine applications", "Architectural"],
    },
    {
      name: "Stainless Steel 316",
      properties: ["Superior corrosion resistance", "Chloride resistant", "High temperature", "Marine grade"],
      applications: ["Marine environments", "Chemical processing", "Pharmaceutical", "Coastal applications"],
    },
    {
      name: "Galvanized Steel",
      properties: ["Zinc coating protection", "Cost effective", "Good strength", "Weather resistant"],
      applications: ["Construction", "Agriculture", "General industrial", "Outdoor applications"],
    },
    {
      name: "PVC Coated",
      properties: ["Color options", "Weather resistant", "Smooth finish", "Easy installation"],
      applications: ["Fencing", "Sports facilities", "Playground equipment", "Decorative applications"],
    },
  ]

  const applications = [
    {
      industry: "Construction",
      uses: ["Concrete reinforcement", "Security fencing", "Safety barriers", "Architectural features"],
    },
    {
      industry: "Agriculture",
      uses: ["Animal enclosures", "Crop protection", "Poultry farming", "Greenhouse structures"],
    },
    {
      industry: "Industrial",
      uses: ["Filtration systems", "Conveyor belts", "Machine guards", "Ventilation screens"],
    },
    {
      industry: "Food Processing",
      uses: ["Sieving equipment", "Drying racks", "Storage baskets", "Conveyor systems"],
    },
    {
      industry: "Mining",
      uses: ["Screening equipment", "Safety barriers", "Conveyor systems", "Separation screens"],
    },
    {
      industry: "Architectural",
      uses: ["Decorative panels", "Sunshades", "Balustrades", "Ceiling systems"],
    },
  ]

  const standards = [
    "ASTM A185",
    "ASTM A497",
    "ASTM A974",
    "BS 4483",
    "BS 1221",
    "ISO 6935",
    "DIN 488",
    "JIS G3551",
    "AS/NZS 4671",
    "AASHTO M55",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-900 to-green-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Wire Mesh & Wire Netting</h1>
            <p className="text-xl mb-8 text-green-100">
              Comprehensive range of wire mesh and netting solutions for industrial, commercial, and architectural
              applications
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
            <TabsTrigger value="types">Types</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="standards">Standards</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                  <CardDescription>Versatile wire mesh and netting solutions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Dhanvika Global offers an extensive range of wire mesh and wire netting products manufactured from
                    high-quality materials. Our products are designed to meet diverse requirements across industries
                    including construction, agriculture, mining, and architectural applications.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">100+</div>
                      <div className="text-sm text-gray-600">Mesh Sizes</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">10+</div>
                      <div className="text-sm text-gray-600">Material Options</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Advantages</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <span>Wide range of mesh sizes and wire diameters</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <span>Multiple material options for different environments</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <span>Custom sizes and specifications available</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <span>Superior strength and durability</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <span>Corrosion resistant options available</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="types" className="space-y-6">
            <div className="grid gap-6">
              {meshTypes.map((type, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{type.name}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Available Materials:</h4>
                        <div className="flex flex-wrap gap-2">
                          {type.materials.map((material, materialIndex) => (
                            <Badge key={materialIndex} variant="secondary">
                              {material}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Common Applications:</h4>
                        <ul className="space-y-1">
                          {type.applications.map((app, appIndex) => (
                            <li key={appIndex} className="text-sm text-gray-600">
                              • {app}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="materials" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {materials.map((material, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{material.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Properties:</h4>
                        <ul className="space-y-1">
                          {material.properties.map((property, propIndex) => (
                            <li key={propIndex} className="text-sm text-gray-600">
                              • {property}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Applications:</h4>
                        <ul className="space-y-1">
                          {material.applications.map((app, appIndex) => (
                            <li key={appIndex} className="text-sm text-gray-600">
                              • {app}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Technical Specifications</CardTitle>
                <CardDescription>Standard specifications for wire mesh and netting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    {specifications.map((spec, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="font-medium">{spec.property}</span>
                        <span className="text-gray-600">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Common Mesh Sizes:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>2mm x 2mm</div>
                      <div>5mm x 5mm</div>
                      <div>10mm x 10mm</div>
                      <div>15mm x 15mm</div>
                      <div>20mm x 20mm</div>
                      <div>25mm x 25mm</div>
                      <div>50mm x 50mm</div>
                      <div>100mm x 100mm</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {applications.map((app, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{app.industry}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {app.uses.map((use, useIndex) => (
                        <li key={useIndex} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                          <span className="text-sm">{use}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="standards" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Standards & Certifications</CardTitle>
                <CardDescription>Our wire mesh products comply with international standards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {standards.map((standard, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg text-center">
                      <span className="font-medium">{standard}</span>
                    </div>
                  ))}
                </div>
                <Separator className="my-6" />
                <div className="space-y-4">
                  <h4 className="font-semibold">Quality Certifications:</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ul className="space-y-2">
                      <li>• ISO 9001:2015 Quality Management</li>
                      <li>• ISO 14001:2015 Environmental Management</li>
                      <li>• OHSAS 18001 Occupational Health & Safety</li>
                    </ul>
                    <ul className="space-y-2">
                      <li>• CE Marking for European Conformity</li>
                      <li>• ASTM International Standards</li>
                      <li>• British Standards (BS)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-green-600 to-green-800 rounded-lg p-8 text-white">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold">Need Custom Wire Mesh Solutions?</h2>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Get expert consultation and custom quotes for your specific wire mesh and netting requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-900 border-white hover:bg-white hover:text-green-900"
              >
                <Calculator className="mr-2 h-5 w-5" />
                <Link href="/metal-calculator">Metal Calculator</Link>
                
              </Button>
              
            </div>
            <div className="flex justify-center space-x-8 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+91 9256613380</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@dhanvikaglobal.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
