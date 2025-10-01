import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calculator, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Carbon Steel Flanges | Dhanvika Global",
  description:
    "High-quality carbon steel flanges in ASTM A105, A350 LF2, A694 grades. ASME B16.5, B16.47 compliant flanges for oil & gas, power generation applications.",
}

export default function CarbonSteelFlangesPage() {
  const grades = [
    {
      grade: "ASTM A105",
      description: "Standard carbon steel forging grade",
      tempRange: "-29°C to 425°C (-20°F to 800°F)",
      applications: "General purpose applications, oil & gas, power generation",
      characteristics: "Good weldability, moderate strength, economical",
    },
    {
      grade: "ASTM A350 LF2",
      description: "Low temperature carbon steel",
      tempRange: "-46°C to 345°C (-50°F to 650°F)",
      applications: "Low temperature service, LNG applications, cryogenic systems",
      characteristics: "Impact tested, suitable for sub-zero temperatures",
    },
    {
      grade: "ASTM A694 F42/F46/F52/F60/F65/F70",
      description: "High yield strength carbon steel",
      tempRange: "-29°C to 400°C (-20°F to 750°F)",
      applications: "High pressure transmission pipelines, wellhead equipment",
      characteristics: "High strength, excellent toughness, API 5L compatible",
    },
    {
      grade: "ASTM A516 Gr 60/70",
      description: "Pressure vessel quality carbon steel",
      tempRange: "-29°C to 425°C (-20°F to 800°F)",
      applications: "Pressure vessels, boilers, heat exchangers",
      characteristics: "Fine grain structure, good notch toughness",
    },
  ]

  const flangeTypes = [
    {
      type: "Weld Neck Flanges",
      description: "Butt welded to pipe, provides smooth bore and excellent strength",
      applications: "High pressure and temperature applications, critical services",
    },
    {
      type: "Slip On Flanges",
      description: "Slipped over pipe and fillet welded, most economical option",
      applications: "Low to medium pressure applications, general purpose",
    },
    {
      type: "Socket Weld Flanges",
      description: "Pipe inserted into socket and fillet welded",
      applications: "Small bore piping, high pressure applications",
    },
    {
      type: "Threaded Flanges",
      description: "Screwed onto pipe without welding",
      applications: "Low pressure, non-critical applications, maintenance areas",
    },
    {
      type: "Blind Flanges",
      description: "Solid disc used to close pipe ends or vessel openings",
      applications: "Pressure testing, future connections, vessel closures",
    },
    {
      type: "Lap Joint Flanges",
      description: "Used with stub ends, allows easy alignment",
      applications: "Frequent dismantling, lined systems, dissimilar metals",
    },
  ]

  const advantages = [
    {
      title: "Cost Effectiveness",
      description: "Most economical option for general purpose applications with good performance characteristics",
    },
    {
      title: "High Strength",
      description: "Excellent mechanical properties suitable for high pressure and temperature applications",
    },
    {
      title: "Weldability",
      description: "Excellent weldability with standard welding procedures and consumables",
    },
    {
      title: "Availability",
      description: "Readily available in various sizes and pressure classes with short lead times",
    },
    {
      title: "Machinability",
      description: "Easy to machine and fabricate with standard tooling and equipment",
    },
    {
      title: "Standards Compliance",
      description: "Manufactured to international standards ensuring quality and interchangeability",
    },
  ]

  const applications = [
    {
      industry: "Oil & Gas",
      applications: ["Refineries", "Petrochemical plants", "Pipeline systems", "Wellhead equipment"],
    },
    {
      industry: "Power Generation",
      applications: ["Steam systems", "Boiler applications", "Turbine systems", "Cooling water"],
    },
    {
      industry: "Chemical Processing",
      applications: ["Process piping", "Storage tanks", "Heat exchangers", "Reactor systems"],
    },
    {
      industry: "Water Treatment",
      applications: ["Water distribution", "Sewage treatment", "Industrial water systems", "Municipal systems"],
    },
    {
      industry: "Construction",
      applications: ["HVAC systems", "Fire protection", "Plumbing systems", "Industrial buildings"],
    },
    {
      industry: "Mining",
      applications: ["Slurry systems", "Process water", "Tailings handling", "Equipment connections"],
    },
  ]

  const standards = [
    "ASME B16.5 (NPS 1/2 to 24)",
    "ASME B16.47 Series A & B (NPS 26 to 60)",
    "ASTM A105 (Standard Grade)",
    "ASTM A350 LF2 (Low Temperature)",
    "ASTM A694 (High Yield Strength)",
    "ASTM A516 Gr 60/70 (Pressure Vessel)",
    "MSS SP-44 (Steel Pipeline Flanges)",
    "API 605 (Large Diameter Flanges)",
    "DIN 2527, 2566, 2573, 2576",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Carbon Steel Flanges</h1>
            <p className="text-xl mb-8 text-gray-100">
              High-quality carbon steel flanges in various grades including A105, A350 LF2, and A694. Cost-effective
              solutions for oil & gas, power generation, and industrial applications.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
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
                    Dhanvika Global manufactures premium quality carbon steel flanges that provide excellent performance
                    and value for a wide range of industrial applications. Our carbon steel flanges are the most
                    cost-effective solution for general purpose piping systems.
                  </p>
                  <p>
                    Available in multiple grades including ASTM A105, A350 LF2, and A694 series, our carbon steel
                    flanges meet the demanding requirements of oil & gas, power generation, and chemical processing
                    industries.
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
                      Cost-effective solution
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      High mechanical strength
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent weldability
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Multiple grade options
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      ASME B16.5 & B16.47 compliant
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Wide temperature range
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
                    <CardTitle className="text-gray-900 flex items-center gap-2">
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
                        <h4 className="font-semibold mb-2">Key Characteristics</h4>
                        <p className="text-sm text-gray-600">{grade.characteristics}</p>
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
                    <CardTitle className="text-gray-900">{type.type}</CardTitle>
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
                    <CardTitle className="text-gray-900">{advantage.title}</CardTitle>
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
                    <CardTitle className="text-gray-900">{app.industry}</CardTitle>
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
                  <CardTitle>Temperature & Pressure Ratings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">ASTM A105 Ratings</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>150# @ 38°C (100°F)</span>
                            <span>19.3 bar (280 psi)</span>
                          </div>
                          <div className="flex justify-between">
                            <span>300# @ 38°C (100°F)</span>
                            <span>51.0 bar (740 psi)</span>
                          </div>
                          <div className="flex justify-between">
                            <span>600# @ 38°C (100°F)</span>
                            <span>102.1 bar (1480 psi)</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Temperature Limits</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>A105 Maximum</span>
                            <span>425°C (800°F)</span>
                          </div>
                          <div className="flex justify-between">
                            <span>A350 LF2 Minimum</span>
                            <span>-46°C (-50°F)</span>
                          </div>
                          <div className="flex justify-between">
                            <span>A694 Maximum</span>
                            <span>400°C (750°F)</span>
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
        <Card className="mt-12 bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">Need Carbon Steel Flanges for Your Project?</h2>
              <p className="text-gray-700 max-w-2xl mx-auto">
                Get competitive quotes for your carbon steel flange requirements. Our technical team can help you select
                the right grade and configuration for your specific application.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-5 w-5" />
                  <Link href="/contact">Request Quote</Link>
                  
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-600 text-gray-600 hover:bg-gray-600 hover:text-white"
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
