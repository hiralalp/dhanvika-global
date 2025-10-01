import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calculator, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Nickel Alloy Flanges | Dhanvika Global",
  description:
    "Premium nickel alloy flanges in Alloy 200, 400, 600, 625, 686 grades. Superior corrosion resistance for chemical processing and marine applications.",
}

export default function NickelAlloyFlangesPage() {
  const grades = [
    {
      grade: "Nickel 200/201",
      description: "Commercially pure nickel",
      tempRange: "-196°C to 315°C (-320°F to 600°F)",
      applications: "Caustic handling, food processing, electronics",
      corrosionResistance: "Excellent resistance to caustic solutions",
    },
    {
      grade: "Alloy 400 (Monel 400)",
      description: "Nickel-copper alloy",
      tempRange: "-29°C to 480°C (-20°F to 900°F)",
      applications: "Marine environments, chemical processing, oil refining",
      corrosionResistance: "Outstanding seawater corrosion resistance",
    },
    {
      grade: "Alloy 600 (Inconel 600)",
      description: "Nickel-chromium alloy",
      tempRange: "-196°C to 1093°C (-320°F to 2000°F)",
      applications: "High temperature applications, nuclear industry",
      corrosionResistance: "Excellent high temperature oxidation resistance",
    },
    {
      grade: "Alloy 625 (Inconel 625)",
      description: "Nickel-chromium-molybdenum alloy",
      tempRange: "-196°C to 982°C (-320°F to 1800°F)",
      applications: "Aerospace, chemical processing, marine",
      corrosionResistance: "Superior resistance to pitting and crevice corrosion",
    },
    {
      grade: "Alloy 686 (Hastelloy C-686)",
      description: "Nickel-chromium-molybdenum-tungsten alloy",
      tempRange: "-29°C to 316°C (-20°F to 600°F)",
      applications: "Severe chemical environments, pollution control",
      corrosionResistance: "Outstanding resistance to aggressive chemicals",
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
      description: "Slipped over pipe and fillet welded",
      applications: "Medium pressure applications, easy installation",
    },
    {
      type: "Socket Weld Flanges",
      description: "Pipe inserted into socket and fillet welded",
      applications: "Small bore piping, high pressure applications",
    },
    {
      type: "Threaded Flanges",
      description: "Screwed onto pipe without welding",
      applications: "Low pressure, non-critical applications",
    },
    {
      type: "Blind Flanges",
      description: "Solid disc used to close pipe ends or vessel openings",
      applications: "Pressure testing, future connections, vessel closures",
    },
    {
      type: "Lap Joint Flanges",
      description: "Used with stub ends, allows easy alignment",
      applications: "Frequent dismantling, dissimilar metals, lined systems",
    },
  ]

  const advantages = [
    {
      title: "Superior Corrosion Resistance",
      description:
        "Exceptional resistance to a wide range of corrosive environments including acids, alkalis, and seawater",
    },
    {
      title: "High Temperature Performance",
      description: "Maintains mechanical properties and corrosion resistance at elevated temperatures",
    },
    {
      title: "Excellent Fabricability",
      description: "Good formability and weldability with proper procedures and filler materials",
    },
    {
      title: "Long Service Life",
      description: "Extended operational life in aggressive environments reduces maintenance costs",
    },
    {
      title: "Versatile Applications",
      description: "Suitable for diverse industries from chemical processing to aerospace applications",
    },
    {
      title: "Stress Corrosion Resistance",
      description: "Excellent resistance to stress corrosion cracking in chloride environments",
    },
  ]

  const applications = [
    {
      industry: "Chemical Processing",
      applications: ["Acid handling systems", "Reactor vessels", "Heat exchangers", "Distillation columns"],
    },
    {
      industry: "Marine & Offshore",
      applications: ["Seawater systems", "Offshore platforms", "Desalination plants", "Marine vessels"],
    },
    {
      industry: "Aerospace",
      applications: ["Jet engines", "Rocket motors", "Gas turbines", "Exhaust systems"],
    },
    {
      industry: "Nuclear",
      applications: ["Steam generators", "Reactor components", "Fuel handling", "Waste processing"],
    },
    {
      industry: "Pollution Control",
      applications: ["Scrubber systems", "Stack liners", "Ductwork", "Waste treatment"],
    },
    {
      industry: "Food Processing",
      applications: ["Processing equipment", "Storage tanks", "Piping systems", "Heat exchangers"],
    },
  ]

  const standards = [
    "ASME B16.5 (NPS 1/2 to 24)",
    "ASME B16.47 Series A & B (NPS 26 to 60)",
    "ASTM B564 (Nickel Alloy Flanges)",
    "ASTM B366 (Nickel Alloy Fittings)",
    "ASME SB-564 (Boiler Code)",
    "NACE MR0175/ISO 15156",
    "DIN 2527, 2566, 2573, 2576",
    "EN 1092-1",
    "JIS B2220",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-900 to-teal-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nickel Alloy Flanges</h1>
            <p className="text-xl mb-8 text-green-100">
              Premium nickel alloy flanges with superior corrosion resistance and high-temperature performance.
              Engineered for the most demanding chemical processing and marine applications.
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
                    Dhanvika Global manufactures premium quality nickel alloy flanges that provide exceptional corrosion
                    resistance and high-temperature performance. Our nickel alloy flanges are engineered for the most
                    demanding applications in chemical processing, marine, and aerospace industries.
                  </p>
                  <p>
                    Available in grades including Nickel 200/201, Alloy 400, 600, 625, and 686, our nickel alloy flanges
                    offer superior performance in aggressive environments where standard materials fail to provide
                    adequate service life.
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
                      Exceptional corrosion resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      High temperature performance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Superior mechanical properties
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Multiple alloy grades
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
                    <CardTitle className="text-green-900 flex items-center gap-2">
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
                    <CardTitle className="text-green-900">{type.type}</CardTitle>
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
                    <CardTitle className="text-green-900">{advantage.title}</CardTitle>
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
                    <CardTitle className="text-green-900">{app.industry}</CardTitle>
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
                  <CardTitle>Corrosion Resistance Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Acid Resistance</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Alloy 686</span>
                            <Badge variant="outline">Excellent</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Alloy 625</span>
                            <Badge variant="outline">Very Good</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Alloy 600</span>
                            <Badge variant="outline">Good</Badge>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Seawater Resistance</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Alloy 400</span>
                            <Badge variant="outline">Excellent</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Alloy 625</span>
                            <Badge variant="outline">Excellent</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Nickel 200</span>
                            <Badge variant="outline">Good</Badge>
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
        <Card className="mt-12 bg-gradient-to-r from-green-50 to-teal-100 border-green-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-green-900">
                Need Nickel Alloy Flanges for Corrosive Environments?
              </h2>
              <p className="text-green-700 max-w-2xl mx-auto">
                Get expert consultation for your nickel alloy flange requirements. Our technical team can help you
                select the optimal grade for your specific corrosive environment and operating conditions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-5 w-5" />
                  <Link href="/contact">Request Quote</Link>
                  
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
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
