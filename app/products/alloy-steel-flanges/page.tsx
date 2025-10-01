import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calculator, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Alloy Steel Flanges | Dhanvika Global",
  description:
    "High-temperature alloy steel flanges in P11, P22, P91, P92 grades. ASTM A182 compliant flanges for power generation and petrochemical applications.",
}

export default function AlloySteelFlangesPage() {
  const grades = [
    {
      grade: "ASTM A182 F11 (P11)",
      description: "1.25% Chromium - 0.5% Molybdenum alloy steel",
      tempRange: "-29°C to 593°C (-20°F to 1100°F)",
      applications: "Power generation, oil refining, petrochemical processing",
      characteristics: "Good high temperature strength, creep resistance",
    },
    {
      grade: "ASTM A182 F22 (P22)",
      description: "2.25% Chromium - 1% Molybdenum alloy steel",
      tempRange: "-29°C to 649°C (-20°F to 1200°F)",
      applications: "High temperature steam systems, hydrocracking units",
      characteristics: "Excellent high temperature properties, oxidation resistance",
    },
    {
      grade: "ASTM A182 F91 (P91)",
      description: "Modified 9% Chromium - 1% Molybdenum steel",
      tempRange: "-29°C to 649°C (-20°F to 1200°F)",
      applications: "Advanced power plants, supercritical boilers",
      characteristics: "Superior creep strength, thermal fatigue resistance",
    },
    {
      grade: "ASTM A182 F92 (P92)",
      description: "9% Chromium - 0.5% Molybdenum - Tungsten steel",
      tempRange: "-29°C to 649°C (-20°F to 1200°F)",
      applications: "Ultra-supercritical power plants, advanced steam systems",
      characteristics: "Outstanding creep rupture strength, thermal stability",
    },
    {
      grade: "ASTM A182 F5 (P5)",
      description: "5% Chromium - 0.5% Molybdenum alloy steel",
      tempRange: "-29°C to 649°C (-20°F to 1200°F)",
      applications: "High temperature hydrogen service, catalytic reforming",
      characteristics: "Good hydrogen attack resistance, high temperature strength",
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
      applications: "Medium pressure and temperature applications",
    },
    {
      type: "Socket Weld Flanges",
      description: "Pipe inserted into socket and fillet welded",
      applications: "Small bore high temperature piping, instrument connections",
    },
    {
      type: "Threaded Flanges",
      description: "Screwed onto pipe without welding",
      applications: "Low pressure applications, maintenance areas",
    },
    {
      type: "Blind Flanges",
      description: "Solid disc used to close pipe ends or vessel openings",
      applications: "Pressure testing, future connections, vessel closures",
    },
    {
      type: "Lap Joint Flanges",
      description: "Used with stub ends, allows easy alignment",
      applications: "Frequent dismantling, thermal expansion considerations",
    },
  ]

  const advantages = [
    {
      title: "High Temperature Performance",
      description: "Excellent mechanical properties and creep resistance at elevated temperatures up to 649°C",
    },
    {
      title: "Creep Resistance",
      description: "Superior long-term strength under sustained high temperature and stress conditions",
    },
    {
      title: "Oxidation Resistance",
      description: "Good resistance to high temperature oxidation and scaling in steam environments",
    },
    {
      title: "Thermal Fatigue Resistance",
      description: "Excellent resistance to thermal cycling and fatigue in power generation applications",
    },
    {
      title: "Hydrogen Service",
      description: "Suitable for high temperature hydrogen service with proper grade selection",
    },
    {
      title: "Weldability",
      description: "Good weldability with proper preheat and post-weld heat treatment procedures",
    },
  ]

  const applications = [
    {
      industry: "Power Generation",
      applications: ["Steam turbines", "Boiler systems", "Superheater tubes", "Reheater systems"],
    },
    {
      industry: "Oil Refining",
      applications: ["Hydrocracking units", "Catalytic reforming", "Coker units", "Visbreaking units"],
    },
    {
      industry: "Petrochemical",
      applications: ["Steam crackers", "Reformer furnaces", "High temperature reactors", "Thermal cracking units"],
    },
    {
      industry: "Chemical Processing",
      applications: ["High temperature reactors", "Heat exchangers", "Pressure vessels", "Process piping"],
    },
    {
      industry: "Steel Industry",
      applications: ["Coke ovens", "Blast furnaces", "Hot gas piping", "Heat recovery systems"],
    },
    {
      industry: "Cement Industry",
      applications: ["Kiln systems", "Preheater ducts", "Calciner piping", "Hot gas handling"],
    },
  ]

  const standards = [
    "ASME B16.5 (NPS 1/2 to 24)",
    "ASME B16.47 Series A & B (NPS 26 to 60)",
    "ASTM A182 (Forged Flanges)",
    "ASTM A387 (Pressure Vessel Plates)",
    "ASME SA-182 (Boiler Code)",
    "ASME Section I (Power Boilers)",
    "ASME Section VIII (Pressure Vessels)",
    "DIN 2527, 2566, 2573, 2576",
    "EN 1092-1 (European Standard)",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-900 to-red-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Alloy Steel Flanges</h1>
            <p className="text-xl mb-8 text-orange-100">
              High-temperature alloy steel flanges in P11, P22, P91, P92 grades. Engineered for power generation, oil
              refining, and high-temperature applications.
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
                    Dhanvika Global specializes in manufacturing high-performance alloy steel flanges designed for
                    extreme temperature and pressure applications. Our alloy steel flanges are engineered to withstand
                    the demanding conditions found in power generation and petrochemical industries.
                  </p>
                  <p>
                    Available in grades P11, P22, P91, and P92, our alloy steel flanges offer superior creep resistance,
                    high temperature strength, and excellent long-term reliability in critical high-temperature service
                    applications.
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
                      High temperature performance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Superior creep resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent oxidation resistance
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
                      ASTM A182 compliant
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Power generation approved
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
                    <CardTitle className="text-orange-900 flex items-center gap-2">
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
                    <CardTitle className="text-orange-900">{type.type}</CardTitle>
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
                    <CardTitle className="text-orange-900">{advantage.title}</CardTitle>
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
                    <CardTitle className="text-orange-900">{app.industry}</CardTitle>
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
                  <CardTitle>Heat Treatment Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Normalizing & Tempering</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>P11 (F11)</span>
                            <span>900-950°C + 650-700°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span>P22 (F22)</span>
                            <span>900-950°C + 650-700°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span>P91 (F91)</span>
                            <span>1040-1080°C + 730-780°C</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">PWHT Requirements</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>P11/P22</span>
                            <span>650-700°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span>P91/P92</span>
                            <span>730-780°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Holding Time</span>
                            <span>1 hr per 25mm thickness</span>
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
        <Card className="mt-12 bg-gradient-to-r from-orange-50 to-red-100 border-orange-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-orange-900">
                Need Alloy Steel Flanges for High-Temperature Applications?
              </h2>
              <p className="text-orange-700 max-w-2xl mx-auto">
                Get expert consultation for your high-temperature alloy steel flange requirements. Our technical team
                can help you select the optimal grade for your specific operating conditions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-5 w-5" />
                  <Link href="/contact">Request Quote</Link>
                  
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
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
