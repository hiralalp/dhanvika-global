import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Calculator, FileText, Phone, Mail } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Gaskets - Spiral Wound, Metallic, Non-Metallic Industrial Gaskets | Dhanvika Global",
  description:
    "Comprehensive range of industrial gaskets including spiral wound, metallic, and non-metallic gaskets for flange sealing applications across industries.",
  keywords:
    "gaskets, spiral wound gaskets, metallic gaskets, non-metallic gaskets, flange gaskets, sealing solutions, industrial gaskets",
}

export default function GasketsPage() {
  const gasketTypes = [
    {
      name: "Spiral Wound Gaskets",
      description: "High-performance gaskets for critical sealing applications",
      types: ["Basic Type", "With Inner Ring", "With Outer Ring", "With Inner & Outer Ring"],
      features: ["High temperature resistance", "Excellent recovery", "Chemical resistance", "Reusable"],
      applications: ["High pressure flanges", "Heat exchangers", "Pressure vessels", "Pipeline connections"],
    },
    {
      name: "Metallic Gaskets",
      description: "Solid metal gaskets for extreme conditions",
      types: ["Ring Joint", "Lens Ring", "Oval Ring", "Octagonal Ring", "Flat Metal"],
      features: ["Extreme temperature capability", "High pressure rating", "Chemical inertness", "Long service life"],
      applications: ["API flanges", "High pressure systems", "Cryogenic applications", "High temperature services"],
    },
    {
      name: "Non-Metallic Gaskets",
      description: "Flexible gaskets for general purpose applications",
      types: ["Full Face", "Raised Face", "RTJ Groove", "Tongue & Groove", "Male & Female"],
      features: ["Good conformability", "Chemical resistance", "Cost effective", "Easy installation"],
      applications: ["Water systems", "Chemical processing", "Food & beverage", "General industrial"],
    },
    {
      name: "Composite Gaskets",
      description: "Multi-layer gaskets combining different materials",
      types: ["Metal Clad", "Corrugated Metal", "Jacketed", "Laminated", "Bonded"],
      features: ["Optimized performance", "Tailored properties", "Versatile design", "Enhanced sealing"],
      applications: ["Specialized applications", "Custom requirements", "Hybrid systems", "Multi-service lines"],
    },
  ]

  const materials = [
    {
      name: "Stainless Steel",
      grades: ["304", "316", "321", "347", "410", "Duplex 2205"],
      properties: [
        "Corrosion resistance",
        "High temperature strength",
        "Good formability",
        "Wide chemical compatibility",
      ],
      applications: ["Chemical processing", "Food & beverage", "Pharmaceutical", "Marine applications"],
    },
    {
      name: "Carbon Steel",
      grades: ["A36", "A105", "A516 Gr 70"],
      properties: ["High strength", "Cost effective", "Good machinability", "Wide availability"],
      applications: ["General industrial", "Water treatment", "HVAC systems", "Low pressure applications"],
    },
    {
      name: "Alloy Steel",
      grades: ["4140", "4340", "8620"],
      properties: ["Enhanced strength", "Heat treatable", "Good toughness", "Wear resistance"],
      applications: ["High stress applications", "Automotive", "Aerospace", "Heavy machinery"],
    },
    {
      name: "Non-Metallic Materials",
      grades: ["PTFE", "Graphite", "Rubber", "Fiber", "Ceramic"],
      properties: ["Chemical inertness", "Flexibility", "Temperature resistance", "Electrical insulation"],
      applications: ["Chemical processing", "Food grade applications", "Electrical systems", "Corrosive environments"],
    },
  ]

  const specifications = [
    {
      property: "Size Range",
      value: '1/2" to 120" (DN15 to DN3000)',
    },
    {
      property: "Pressure Rating",
      value: "Class 150 to Class 2500",
    },
    {
      property: "Temperature Range",
      value: "-200°C to +850°C",
    },
    {
      property: "Thickness",
      value: "1.5mm to 6mm",
    },
    {
      property: "Facing Types",
      value: "RF, FF, RTJ, T&G, M&F",
    },
    {
      property: "Standards",
      value: "ASME B16.20, API 6A, DIN",
    },
  ]

  const applications = [
    {
      industry: "Oil & Gas",
      uses: ["Pipeline flanges", "Wellhead equipment", "Refinery systems", "Offshore platforms"],
    },
    {
      industry: "Chemical Processing",
      uses: ["Reactor vessels", "Heat exchangers", "Distillation columns", "Process piping"],
    },
    {
      industry: "Power Generation",
      uses: ["Steam systems", "Turbine connections", "Boiler applications", "Cooling systems"],
    },
    {
      industry: "Water Treatment",
      uses: ["Pump connections", "Valve flanges", "Tank connections", "Pipeline systems"],
    },
    {
      industry: "Food & Beverage",
      uses: ["Processing equipment", "Storage tanks", "Sanitary piping", "Heat exchangers"],
    },
    {
      industry: "Pharmaceutical",
      uses: ["Clean utilities", "Process equipment", "Sterile connections", "Reactor systems"],
    },
  ]

  const standards = [
    "ASME B16.20",
    "API 6A",
    "DIN 2690",
    "BS 1560",
    "JIS B2404",
    "ASTM F104",
    "MSS SP-44",
    "ISO 3601",
    "EN 1514",
    "ANSI B16.21",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-900 to-orange-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Industrial Gaskets</h1>
            <p className="text-xl mb-8 text-orange-100">
              Comprehensive range of high-quality gaskets for reliable sealing solutions across diverse industrial
              applications
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                Request Quote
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
                  <CardDescription>Reliable sealing solutions for industrial applications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Dhanvika Global offers a comprehensive range of industrial gaskets designed to provide reliable
                    sealing solutions for various applications. Our gaskets are manufactured using high-quality
                    materials and advanced manufacturing processes to ensure optimal performance and longevity.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">2500</div>
                      <div className="text-sm text-gray-600">Max Pressure Class</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">850°C</div>
                      <div className="text-sm text-gray-600">Max Temperature</div>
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
                      <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                      <span>Superior sealing performance</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                      <span>Wide range of materials and designs</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                      <span>High temperature and pressure capability</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                      <span>Chemical and corrosion resistance</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                      <span>Custom designs available</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="types" className="space-y-6">
            <div className="grid gap-6">
              {gasketTypes.map((type, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{type.name}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Available Types:</h4>
                        <div className="space-y-2">
                          {type.types.map((gasketType, typeIndex) => (
                            <Badge key={typeIndex} variant="secondary" className="block text-center">
                              {gasketType}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Key Features:</h4>
                        <ul className="space-y-1">
                          {type.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="text-sm text-gray-600">
                              • {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Applications:</h4>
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
            <div className="grid gap-6">
              {materials.map((material, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{material.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Available Grades:</h4>
                        <div className="flex flex-wrap gap-2">
                          {material.grades.map((grade, gradeIndex) => (
                            <Badge key={gradeIndex} variant="outline">
                              {grade}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Properties:</h4>
                        <ul className="space-y-1">
                          {material.properties.map((property, propIndex) => (
                            <li key={propIndex} className="text-sm text-gray-600">
                              • {property}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Applications:</h4>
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
                <CardDescription>Standard specifications for industrial gaskets</CardDescription>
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
                    <h4 className="font-semibold">Flange Facing Types:</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• RF - Raised Face</li>
                      <li>• FF - Flat Face</li>
                      <li>• RTJ - Ring Type Joint</li>
                      <li>• T&G - Tongue & Groove</li>
                      <li>• M&F - Male & Female</li>
                    </ul>
                    <h4 className="font-semibold mt-4">Quality Testing:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Dimensional verification</li>
                      <li>• Material certification</li>
                      <li>• Leak testing</li>
                      <li>• Compression testing</li>
                    </ul>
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
                          <div className="w-1.5 h-1.5 bg-orange-600 rounded-full"></div>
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
                <CardDescription>Our gaskets comply with international standards</CardDescription>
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
                      <li>• PED 2014/68/EU Pressure Equipment Directive</li>
                      <li>• API 6A Wellhead Equipment</li>
                    </ul>
                    <ul className="space-y-2">
                      <li>• NACE MR0175/ISO 15156</li>
                      <li>• Fire Safe Testing API 607</li>
                      <li>• Material Traceability</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-orange-600 to-orange-800 rounded-lg p-8 text-white">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold">Need Custom Gasket Solutions?</h2>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Get expert consultation and custom gasket solutions for your specific sealing requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-900 border-white hover:bg-white hover:text-orange-900"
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
