import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Phone } from "lucide-react"
import Link from "next/link"

export default function InconelPage() {
  const grades = [
    "Inconel 600",
    "Inconel 601",
    "Inconel 625",
    "Inconel 686",
    "Inconel 690",
    "Inconel 718",
    "Inconel 725",
    "Inconel X-750",
    "Inconel 617",
    "Inconel 740",
  ]

  const applications = [
    "Aerospace Industry",
    "Gas Turbine Components",
    "Nuclear Reactors",
    "Chemical Processing",
    "Marine Applications",
    "High-Temperature Furnaces",
    "Heat Treatment Equipment",
    "Jet Engine Components",
  ]

  const products = [
    { name: "Inconel Pipes and Tubes", href: "/products/inconel-pipes-and-tubes" },
    { name: "Inconel Sheets and Plates", href: "/products/inconel-sheets-and-plates" },
    { name: "Inconel Pipe Fittings", href: "/products/inconel-pipe-fittings" },
    { name: "Inconel Flanges", href: "/products/inconel-flanges" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-900 to-red-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Inconel</h1>
            <p className="text-xl mb-8 opacity-90">
              Premium Inconel superalloys delivering exceptional performance in extreme temperatures, high-stress
              environments, and corrosive conditions across aerospace and industrial applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-white text-red-900 hover:bg-gray-100">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-red-900"
                asChild
              >
                <a href="/dhanvika_global_catalog.pdf" download>
                  <Download className="mr-2 h-5 w-5" /> Download Catalog
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="grades">Grades</TabsTrigger>
                <TabsTrigger value="properties">Properties</TabsTrigger>
                <TabsTrigger value="applications">Applications</TabsTrigger>
                <TabsTrigger value="standards">Standards</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Material Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-700">
                      Inconel is a family of austenitic nickel-chromium-based superalloys renowned for their exceptional
                      resistance to extreme temperatures, oxidation, and corrosion. These premium alloys maintain their
                      strength and integrity in the most challenging environments.
                    </p>
                    <p className="text-gray-700">
                      Our Inconel products are the material of choice for critical applications in aerospace, power
                      generation, and chemical processing where failure is not an option and performance must be
                      maintained under extreme conditions.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-red-900 mb-2">Extreme Performance</h4>
                        <ul className="text-sm space-y-1">
                          <li>• High-temperature strength retention</li>
                          <li>• Exceptional oxidation resistance</li>
                          <li>• Superior creep resistance</li>
                          <li>• Excellent fatigue properties</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">Critical Applications</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Jet engine components</li>
                          <li>• Gas turbine parts</li>
                          <li>• Nuclear reactor components</li>
                          <li>• Aerospace structures</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Inconel Grades</CardTitle>
                    <CardDescription>
                      Aerospace-grade Inconel alloys for the most demanding applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {grades.map((grade) => (
                        <div key={grade} className="p-3 border rounded-lg hover:bg-gray-50">
                          <Badge variant="outline" className="mb-2">
                            {grade}
                          </Badge>
                          <p className="text-sm text-gray-600">Aerospace-grade superalloy for extreme conditions</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="properties" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Chemical Composition (%)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Nickel (Ni)</span>
                          <span>58-63</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Chromium (Cr)</span>
                          <span>20-23</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Molybdenum (Mo)</span>
                          <span>8-10</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Niobium (Nb)</span>
                          <span>3.15-4.15</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Iron (Fe)</span>
                          <span>≤ 5.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Carbon (C)</span>
                          <span>≤ 0.10</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Composition for Inconel 625</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Mechanical Properties</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Tensile Strength</span>
                          <span>830 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yield Strength</span>
                          <span>415 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Elongation</span>
                          <span>30% min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hardness</span>
                          <span>≤ 250 HB</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Density</span>
                          <span>8.44 g/cm³</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Service Temp</span>
                          <span>Up to 980°C</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Properties for Inconel 625</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="applications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Industry Applications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {applications.map((app) => (
                        <div key={app} className="flex items-center space-x-3 p-3 border rounded-lg">
                          <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                          <span className="font-medium">{app}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="standards" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Standards Compliance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASTM Standards</h4>
                        <p className="text-sm text-gray-600">B166, B167, B168, B564, B751</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASME Standards</h4>
                        <p className="text-sm text-gray-600">SB166, SB167, SB168, SB564</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">Aerospace</h4>
                        <p className="text-sm text-gray-600">AMS 5540, AMS 5599, NACE</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Related Products</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {products.map((product) => (
                  <Link
                    key={product.name}
                    href={product.href}
                    className="block p-3 border rounded-lg hover:bg-red-50 hover:border-red-200 transition-colors"
                  >
                    <span className="text-sm font-medium text-red-900">{product.name}</span>
                    <ArrowRight className="h-4 w-4 float-right mt-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-red-900 text-white">
              <CardHeader>
                <CardTitle>Aerospace Certification</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  Get certified Inconel materials meeting aerospace and critical industry standards.
                </p>
                <Button className="w-full bg-white text-red-900 hover:bg-gray-100">
                  <Phone className="mr-2 h-4 w-4" />
                  Aerospace Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
