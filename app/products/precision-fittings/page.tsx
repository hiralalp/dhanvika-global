import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Calculator, FileText, Phone, Mail } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Precision Fittings - High Precision Instrumentation & Tube Fittings | Dhanvika Global",
  description:
    "Ultra-precise instrumentation and tube fittings for critical applications. Available in stainless steel and exotic alloys with superior dimensional accuracy.",
  keywords:
    "precision fittings, instrumentation fittings, tube fittings, compression fittings, needle valves, precision machined fittings",
}

export default function PrecisionFittingsPage() {
  const fittingCategories = [
    {
      name: "Compression Fittings",
      description: "Leak-tight connections for instrumentation tubing",
      types: ["Straight Connectors", "Elbows", "Tees", "Crosses", "Reducers", "Bulkhead Connectors"],
      features: ["Zero leakage", "Easy installation", "Reusable", "High pressure capability"],
    },
    {
      name: "Instrumentation Valves",
      description: "Precision control valves for critical applications",
      types: ["Needle Valves", "Ball Valves", "Check Valves", "Relief Valves", "Manifold Valves"],
      features: ["Fine flow control", "Bubble-tight shutoff", "High cycle life", "Precise operation"],
    },
    {
      name: "Quick Connect Fittings",
      description: "Fast and reliable connections for maintenance",
      types: ["Push-to-Connect", "Quick Disconnect", "Dry Break Couplings", "Safety Couplings"],
      features: ["Tool-free installation", "Instant connection", "Leak-proof design", "High reliability"],
    },
    {
      name: "Tube End Fittings",
      description: "Precision machined fittings for tube connections",
      types: ["Ferrules", "Nuts", "Sleeves", "End Caps", "Plugs", "Adapters"],
      features: ["Precise tolerances", "Superior finish", "Corrosion resistant", "Long service life"],
    },
  ]

  const materials = [
    {
      name: "316 Stainless Steel",
      properties: ["Superior corrosion resistance", "High strength", "Non-magnetic", "Easy to clean"],
      applications: ["Chemical processing", "Pharmaceutical", "Food & beverage", "Marine environments"],
    },
    {
      name: "Hastelloy C276",
      properties: [
        "Exceptional corrosion resistance",
        "High temperature stability",
        "Stress corrosion cracking resistance",
      ],
      applications: ["Chemical processing", "Pollution control", "Pulp & paper", "Waste treatment"],
    },
    {
      name: "Inconel 625",
      properties: ["High temperature strength", "Oxidation resistance", "Fatigue resistance", "Weldability"],
      applications: ["Aerospace", "Chemical processing", "Marine engineering", "Nuclear applications"],
    },
    {
      name: "Monel 400",
      properties: ["Excellent corrosion resistance", "Good mechanical properties", "Non-magnetic", "Spark resistant"],
      applications: ["Marine applications", "Chemical processing", "Oil refining", "Electrical components"],
    },
  ]

  const specifications = [
    {
      property: "Tube Size Range",
      value: '1/16" to 2" (1.6mm to 50mm)',
    },
    {
      property: "Pressure Rating",
      value: "Up to 20,000 PSI (1379 bar)",
    },
    {
      property: "Temperature Range",
      value: "-200°C to +650°C",
    },
    {
      property: "Tolerance",
      value: "±0.05mm to ±0.1mm",
    },
    {
      property: "Surface Finish",
      value: "Ra 0.4 to Ra 1.6 μm",
    },
    {
      property: "Leak Rate",
      value: "< 1 x 10⁻⁹ mbar·l/s",
    },
  ]

  const applications = [
    {
      industry: "Analytical Instrumentation",
      uses: ["Gas chromatography", "Mass spectrometry", "HPLC systems", "Sample handling"],
    },
    {
      industry: "Semiconductor",
      uses: ["Gas delivery systems", "Chemical vapor deposition", "Plasma etching", "Ultra-pure applications"],
    },
    {
      industry: "Pharmaceutical",
      uses: ["Process control", "Sampling systems", "Clean utilities", "Sterile connections"],
    },
    {
      industry: "Petrochemical",
      uses: ["Process monitoring", "Sampling lines", "Analyzer connections", "Control systems"],
    },
    {
      industry: "Power Generation",
      uses: ["Steam sampling", "Water chemistry", "Turbine monitoring", "Boiler controls"],
    },
    {
      industry: "Research & Development",
      uses: ["Laboratory equipment", "Pilot plants", "Test systems", "Prototype development"],
    },
  ]

  const standards = [
    "ASTM A479",
    "ASTM A276",
    "DIN 2353",
    "ISO 8434",
    "JIS B2351",
    "ANSI/ASME B31.3",
    "API 6A",
    "NACE MR0175",
    "ISO 15156",
    "ASTM F1387",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Precision Fittings</h1>
            <p className="text-xl mb-8 text-indigo-100">
              Ultra-precise instrumentation and tube fittings engineered for critical applications requiring zero
              leakage and superior performance
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-900 border-white hover:bg-white hover:text-indigo-900"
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
            <TabsTrigger value="categories">Categories</TabsTrigger>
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
                  <CardDescription>Ultra-precision fittings for critical applications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Dhanvika Global's precision fittings are engineered for applications demanding the highest levels of
                    accuracy, reliability, and leak-tight performance. Our fittings are manufactured using advanced CNC
                    machining and precision manufacturing techniques to ensure consistent quality and performance.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-indigo-50 rounded-lg">
                      <div className="text-2xl font-bold text-indigo-600">±0.05mm</div>
                      <div className="text-sm text-gray-600">Precision Tolerance</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">20,000</div>
                      <div className="text-sm text-gray-600">PSI Max Pressure</div>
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
                      <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                      <span>Ultra-precise dimensional accuracy</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                      <span>Zero leakage performance</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                      <span>Superior surface finish</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                      <span>High pressure and temperature capability</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                      <span>Corrosion resistant materials</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <div className="grid gap-6">
              {fittingCategories.map((category, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{category.name}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Available Types:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {category.types.map((type, typeIndex) => (
                            <Badge key={typeIndex} variant="secondary" className="justify-center text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Key Features:</h4>
                        <ul className="space-y-1">
                          {category.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="text-sm text-gray-600">
                              • {feature}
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
                <CardDescription>Precision specifications for instrumentation fittings</CardDescription>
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
                    <h4 className="font-semibold">Quality Features:</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• CNC machined for precision</li>
                      <li>• 100% pressure tested</li>
                      <li>• Helium leak tested</li>
                      <li>• Surface finish verified</li>
                      <li>• Dimensional inspection</li>
                      <li>• Material certification</li>
                    </ul>
                    <h4 className="font-semibold mt-4">Connection Types:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Compression fittings</li>
                      <li>• NPT threaded</li>
                      <li>• VCR (Vacuum Coupling)</li>
                      <li>• Swagelok compatible</li>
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
                          <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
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
                <CardDescription>Our precision fittings comply with international standards</CardDescription>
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
                      <li>• AS9100 Aerospace Quality</li>
                    </ul>
                    <ul className="space-y-2">
                      <li>• NACE MR0175/ISO 15156</li>
                      <li>• Clean Room Manufacturing</li>
                      <li>• Traceability Documentation</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-lg p-8 text-white">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold">Need Ultra-Precision Fittings?</h2>
            <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
              Get expert consultation and custom solutions for your precision fitting requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-900 border-white hover:bg-white hover:text-indigo-900"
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
