import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calculator, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Monel Flanges | Dhanvika Global",
  description:
    "High-performance Monel 400 and Monel K-500 flanges with exceptional seawater corrosion resistance. Ideal for marine and chemical processing applications.",
}

export default function MonelFlangesPage() {
  const grades = [
    {
      grade: "Monel 400",
      description: "Nickel-copper alloy (67% Ni, 30% Cu)",
      tempRange: "-196°C to 480°C (-320°F to 900°F)",
      applications: "Marine hardware, chemical processing, oil refining",
      corrosionResistance: "Outstanding resistance to seawater and marine atmospheres",
    },
    {
      grade: "Monel K-500",
      description: "Age-hardenable nickel-copper alloy",
      tempRange: "-253°C to 480°C (-425°F to 900°F)",
      applications: "Pump shafts, valve stems, springs, fasteners",
      corrosionResistance: "Excellent seawater resistance with higher strength",
    },
    {
      grade: "Monel R-405",
      description: "Free-machining nickel-copper alloy",
      tempRange: "-196°C to 480°C (-320°F to 900°F)",
      applications: "Screw machine products, valve seats, water meter parts",
      corrosionResistance: "Similar to Monel 400 with improved machinability",
    },
  ]

  const flangeTypes = [
    {
      type: "Weld Neck Flanges",
      description: "Butt welded to pipe, provides smooth bore and excellent strength",
      applications: "High pressure marine systems, critical seawater applications",
    },
    {
      type: "Slip On Flanges",
      description: "Slipped over pipe and fillet welded",
      applications: "Medium pressure marine applications, easy installation",
    },
    {
      type: "Socket Weld Flanges",
      description: "Pipe inserted into socket and fillet welded",
      applications: "Small bore seawater piping, instrument connections",
    },
    {
      type: "Threaded Flanges",
      description: "Screwed onto pipe without welding",
      applications: "Low pressure marine applications, maintenance areas",
    },
    {
      type: "Blind Flanges",
      description: "Solid disc used to close pipe ends or vessel openings",
      applications: "Seawater system isolation, pressure testing, vessel closures",
    },
    {
      type: "Lap Joint Flanges",
      description: "Used with stub ends, allows easy alignment",
      applications: "Frequent dismantling, seawater systems, lined piping",
    },
  ]

  const advantages = [
    {
      title: "Exceptional Seawater Resistance",
      description: "Outstanding resistance to seawater corrosion, marine atmospheres, and salt spray environments",
    },
    {
      title: "High Strength",
      description: "Excellent mechanical properties with good strength-to-weight ratio, especially Monel K-500",
    },
    {
      title: "Temperature Versatility",
      description: "Maintains properties from cryogenic temperatures to 480°C (900°F)",
    },
    {
      title: "Biofouling Resistance",
      description: "Natural resistance to marine organism attachment and biofouling",
    },
    {
      title: "Fabricability",
      description: "Good formability and weldability with proper procedures and techniques",
    },
    {
      title: "Long Service Life",
      description: "Extended operational life in marine environments reduces maintenance and replacement costs",
    },
  ]

  const applications = [
    {
      industry: "Marine & Offshore",
      applications: ["Seawater piping", "Offshore platforms", "Ship propeller shafts", "Marine hardware"],
    },
    {
      industry: "Chemical Processing",
      applications: ["Acid handling", "Alkali processing", "Heat exchangers", "Reactor vessels"],
    },
    {
      industry: "Oil & Gas",
      applications: ["Sour gas service", "Refinery equipment", "Wellhead components", "Subsea equipment"],
    },
    {
      industry: "Desalination",
      applications: ["Seawater intake", "Brine handling", "Heat exchangers", "Pump components"],
    },
    {
      industry: "Power Generation",
      applications: ["Cooling water systems", "Condenser tubes", "Steam systems", "Turbine components"],
    },
    {
      industry: "Aerospace",
      applications: ["Rocket engines", "Fuel systems", "Hydraulic systems", "Structural components"],
    },
  ]

  const standards = [
    "ASME B16.5 (NPS 1/2 to 24)",
    "ASME B16.47 Series A & B (NPS 26 to 60)",
    "ASTM B564 (Nickel Alloy Flanges)",
    "ASTM B127 (Monel Plate & Sheet)",
    "ASME SB-564 (Boiler Code)",
    "NACE MR0175/ISO 15156",
    "DIN 2527, 2566, 2573, 2576",
    "EN 1092-1",
    "JIS B2220",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-900 to-cyan-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Monel Flanges</h1>
            <p className="text-xl mb-8 text-teal-100">
              High-performance Monel flanges with exceptional seawater corrosion resistance. Engineered for marine,
              offshore, and chemical processing applications.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="mr-2 h-5 w-5" />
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
            <TabsTrigger value="grades">Grades</TabsTrigger>
            <TabsTrigger value="types">Types</TabsTrigger>
            <TabsTrigger value="advantages">Advantages</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="technical">Technical Data</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Dhanvika Global manufactures premium quality Monel flanges that provide exceptional corrosion
                    resistance in marine and chemical environments. Monel alloys are renowned for their outstanding
                    performance in seawater and other aggressive media.
                  </p>
                  <p>
                    Our Monel flanges are available in grades 400, K-500, and R-405, offering superior resistance to
                    seawater corrosion, marine atmospheres, and various chemical environments where standard materials
                    fail to provide adequate service life.
                  </p>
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
                      Exceptional seawater resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      High strength properties
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Marine biofouling resistance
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
                      ASTM B564 compliant
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      NACE approved grades
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Size Range & Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Size Range</h4>
                    <p>NPS 1/2" to 60" (DN15 to DN1500)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Pressure Class</h4>
                    <p>150# to 2500# (PN6 to PN420)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Face Type</h4>
                    <p>RF, FF, RTJ, Groove & Tongue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="grades" className="space-y-6">
            <div className="grid gap-6">
              {grades.map((grade, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-teal-900 flex items-center gap-2">
                      {grade.grade}
                      <Badge variant="outline">{grade.tempRange}</Badge>
                    </CardTitle>
                    <CardDescription>{grade.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Applications</h4>
                        <p className="text-sm text-gray-600">{grade.applications}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Corrosion Resistance</h4>
                        <p className="text-sm text-gray-600">{grade.corrosionResistance}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="types" className="space-y-6">
            <div className="grid gap-6">
              {flangeTypes.map((type, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-teal-900">{type.type}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <h4 className="font-semibold mb-2">Typical Applications</h4>
                      <p className="text-sm text-gray-600">{type.applications}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="advantages" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {advantages.map((advantage, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-teal-900">{advantage.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{advantage.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {applications.map((app, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-teal-900">{app.industry}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {app.applications.map((application, appIndex) => (
                        <li key={appIndex} className="flex items-center">
                          <Badge variant="outline" className="mr-2">
                            •
                          </Badge>
                          {application}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="technical" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Standards & Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {standards.map((standard, index) => (
                      <div key={index} className="flex items-center">
                        <Badge variant="outline" className="mr-2">
                          ✓
                        </Badge>
                        {standard}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Chemical Composition (Typical %)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Monel 400</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Nickel</span>
                            <span>63.0 - 70.0%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Copper</span>
                            <span>28.0 - 34.0%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Iron</span>
                            <span>2.5% max</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Manganese</span>
                            <span>2.0% max</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Monel K-500</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Nickel</span>
                            <span>63.0 - 70.0%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Copper</span>
                            <span>27.0 - 33.0%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Aluminum</span>
                            <span>2.3 - 3.15%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Titanium</span>
                            <span>0.35 - 0.85%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="mt-12 bg-gradient-to-r from-teal-50 to-cyan-100 border-teal-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-teal-900">Need Monel Flanges for Marine Applications?</h2>
              <p className="text-teal-700 max-w-2xl mx-auto">
                Get expert consultation for your Monel flange requirements. Our technical team can help you select the
                optimal grade for your specific marine or chemical processing application.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-5 w-5" />
                  <Link href="/contact">Request Quote</Link>
                  
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white"
                >
                  <Calculator className="mr-2 h-5 w-5" />
                  <Link href="/metal-calculator">Weight Calculator</Link>
                  
                </Button>
                
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
