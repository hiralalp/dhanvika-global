import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Calculator, FileText, Phone, Mail } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Forged Fittings - High Pressure Stainless Steel, Carbon Steel, Alloy Steel | Dhanvika Global",
  description:
    "Premium quality forged fittings for high pressure applications. Available in stainless steel, carbon steel, and alloy steel with socket weld and threaded connections.",
  keywords:
    "forged fittings, socket weld fittings, threaded fittings, high pressure fittings, stainless steel fittings, carbon steel fittings",
}

export default function ForgedFittingsPage() {
  const fittingTypes = [
    {
      name: "Socket Weld Fittings",
      description: "Designed for permanent connections with excellent strength",
      types: ["Elbow 90°", "Elbow 45°", "Tee", "Cross", "Coupling", "Half Coupling", "Cap", "Plug"],
      applications: ["High pressure systems", "Chemical processing", "Power generation", "Oil & gas"],
    },
    {
      name: "Threaded Fittings",
      description: "NPT/BSP threaded connections for easy installation",
      types: ["Elbow 90°", "Elbow 45°", "Tee", "Cross", "Coupling", "Union", "Nipple", "Bushing"],
      applications: ["Instrumentation", "Low pressure systems", "Maintenance applications", "Temporary connections"],
    },
    {
      name: "Forged Flanges",
      description: "High strength flanges for critical applications",
      types: ["Weld Neck", "Socket Weld", "Threaded", "Slip On", "Blind", "Lap Joint"],
      applications: [
        "High pressure piping",
        "Critical services",
        "High temperature applications",
        "Offshore platforms",
      ],
    },
  ]

  const materials = [
    {
      name: "Stainless Steel",
      grades: ["304/304L", "316/316L", "321", "347", "904L", "Duplex 2205", "Super Duplex 2507"],
      properties: ["Corrosion resistance", "High temperature strength", "Hygienic properties", "Low maintenance"],
      applications: ["Chemical processing", "Food & beverage", "Pharmaceutical", "Marine applications"],
    },
    {
      name: "Carbon Steel",
      grades: ["A105", "A350 LF2", "A350 LF3", "A694 F42-F70"],
      properties: ["High strength", "Cost effective", "Good weldability", "Wide temperature range"],
      applications: ["Oil & gas", "Power generation", "General industrial", "Water treatment"],
    },
    {
      name: "Alloy Steel",
      grades: ["A182 F11", "A182 F22", "A182 F5", "A182 F9", "A182 F91"],
      properties: ["High temperature strength", "Creep resistance", "Thermal stability", "Enhanced toughness"],
      applications: ["Power plants", "Petrochemical", "High temperature services", "Pressure vessels"],
    },
    {
      name: "Nickel Alloys",
      grades: ["Inconel 600", "Inconel 625", "Hastelloy C276", "Monel 400", "Incoloy 825"],
      properties: [
        "Extreme corrosion resistance",
        "High temperature stability",
        "Stress corrosion cracking resistance",
      ],
      applications: ["Chemical processing", "Aerospace", "Marine environments", "High temperature applications"],
    },
  ]

  const specifications = [
    {
      property: "Size Range",
      value: '1/8" to 4" (DN6 to DN100)',
    },
    {
      property: "Pressure Class",
      value: "Class 150 to Class 9000",
    },
    {
      property: "Temperature Range",
      value: "-196°C to +850°C",
    },
    {
      property: "End Connections",
      value: "Socket Weld, Threaded (NPT/BSP)",
    },
    {
      property: "Wall Thickness",
      value: "Schedule 40 to Schedule XXS",
    },
    {
      property: "Testing",
      value: "Hydrostatic, PMI, Dimensional",
    },
  ]

  const standards = [
    "ASME B16.11",
    "ASTM A182",
    "ASTM A105",
    "ASTM A350",
    "ASTM A694",
    "MSS SP-79",
    "MSS SP-83",
    "MSS SP-95",
    "BS 3799",
    "DIN 2999",
  ]

  const applications = [
    {
      industry: "Oil & Gas",
      uses: ["Offshore platforms", "Refineries", "Pipelines", "Wellhead equipment"],
    },
    {
      industry: "Chemical Processing",
      uses: ["Reactor systems", "Heat exchangers", "Distillation columns", "Process piping"],
    },
    {
      industry: "Power Generation",
      uses: ["Steam systems", "Boiler connections", "Turbine piping", "Cooling systems"],
    },
    {
      industry: "Petrochemical",
      uses: ["Cracking units", "Reformers", "Catalyst systems", "High pressure piping"],
    },
    {
      industry: "Pharmaceutical",
      uses: ["Clean utilities", "Process equipment", "Sterile connections", "High purity systems"],
    },
    {
      industry: "Food & Beverage",
      uses: ["Processing equipment", "Sanitary piping", "Storage systems", "CIP systems"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Forged Fittings</h1>
            <p className="text-xl mb-8 text-purple-100">
              High-quality forged fittings for critical high-pressure and high-temperature applications across
              industries
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-900 border-white hover:bg-white hover:text-purple-900"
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
                  <CardDescription>Premium forged fittings for demanding applications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Dhanvika Global manufactures and supplies high-quality forged fittings designed for high-pressure
                    and high-temperature applications. Our forged fittings are manufactured from premium materials and
                    undergo rigorous quality testing to ensure reliability in critical applications.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">9000</div>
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
                  <CardTitle>Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                      <span>Superior strength from forging process</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                      <span>High pressure and temperature ratings</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                      <span>Excellent dimensional accuracy</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                      <span>Wide range of materials and grades</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                      <span>100% PMI tested for material verification</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="types" className="space-y-6">
            <div className="grid gap-6">
              {fittingTypes.map((type, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{type.name}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Available Types:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {type.types.map((fittingType, typeIndex) => (
                            <Badge key={typeIndex} variant="secondary" className="justify-center">
                              {fittingType}
                            </Badge>
                          ))}
                        </div>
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
                        <h4 className="font-semibold mb-3">Key Properties:</h4>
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
                <CardDescription>Standard specifications for forged fittings</CardDescription>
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
                    <h4 className="font-semibold">Pressure-Temperature Ratings:</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Class 3000:</span>
                        <span>Up to 538°C</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Class 6000:</span>
                        <span>Up to 427°C</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Class 9000:</span>
                        <span>Up to 316°C</span>
                      </div>
                    </div>
                    <h4 className="font-semibold mt-4">Quality Testing:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Hydrostatic pressure testing</li>
                      <li>• PMI (Positive Material Identification)</li>
                      <li>• Dimensional inspection</li>
                      <li>• Visual and surface examination</li>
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
                          <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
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
                <CardDescription>Our forged fittings comply with international standards</CardDescription>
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
                      <li>• ASME Section VIII Division 1</li>
                    </ul>
                    <ul className="space-y-2">
                      <li>• NACE MR0175/ISO 15156</li>
                      <li>• API 6A Wellhead Equipment</li>
                      <li>• ASTM Material Specifications</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 text-white">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold">Need High-Quality Forged Fittings?</h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Get expert consultation and competitive quotes for your forged fitting requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-900 border-white hover:bg-white hover:text-purple-900"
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
