import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Phone } from "lucide-react"
import Link from "next/link"

export default function HasteloyPage() {
  const grades = [
    "Hastelloy C276",
    "Hastelloy C22",
    "Hastelloy B3",
    "Hastelloy X",
    "Hastelloy C4",
    "Hastelloy G30",
    "Hastelloy B2",
    "Hastelloy N",
  ]

  const applications = [
    "Chemical Processing",
    "Pollution Control",
    "Pulp & Paper",
    "Waste Treatment",
    "Pharmaceuticals",
    "Petrochemicals",
    "Flue Gas Desulfurization",
    "Sour Gas Service",
  ]

  const products = [
    { name: "Hastelloy Pipes and Tubes", href: "/products/hastelloy-pipes-and-tubes" },
    { name: "Hastelloy Sheets and Plates", href: "/products/hastelloy-sheets-and-plates" },
    { name: "Hastelloy Pipe Fittings", href: "/products/hastelloy-pipe-fittings" },
    { name: "Hastelloy Flanges", href: "/products/hastelloy-flanges" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Hastelloy</h1>
            <p className="text-xl mb-8 opacity-90">
              Premium Hastelloy alloys providing unmatched corrosion resistance in the most aggressive chemical
              environments and extreme conditions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-purple-900"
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
                      Hastelloy is a family of nickel-based superalloys known for their exceptional resistance to
                      corrosion and high-temperature oxidation. These alloys are specifically designed to withstand the
                      most severe chemical processing environments.
                    </p>
                    <p className="text-gray-700">
                      Our Hastelloy products offer superior performance in applications involving strong acids,
                      chlorides, and other aggressive chemicals where conventional materials fail to provide adequate
                      service life.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-purple-900 mb-2">Exceptional Resistance</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Unmatched corrosion resistance</li>
                          <li>• High-temperature stability</li>
                          <li>• Resistance to stress corrosion cracking</li>
                          <li>• Excellent fabricability</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">Premium Quality</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Aerospace grade materials</li>
                          <li>• Rigorous quality control</li>
                          <li>• Complete documentation</li>
                          <li>• Global certifications</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Hastelloy Grades</CardTitle>
                    <CardDescription>Premium Hastelloy grades for the most demanding applications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {grades.map((grade) => (
                        <div key={grade} className="p-3 border rounded-lg hover:bg-gray-50">
                          <Badge variant="outline" className="mb-2">
                            {grade}
                          </Badge>
                          <p className="text-sm text-gray-600">Ultra-high performance for extreme environments</p>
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
                          <span>57 min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Chromium (Cr)</span>
                          <span>14.5-16.5</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Molybdenum (Mo)</span>
                          <span>15-17</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tungsten (W)</span>
                          <span>3-4.5</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Iron (Fe)</span>
                          <span>4-7</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Carbon (C)</span>
                          <span>≤ 0.01</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Composition for Hastelloy C276</p>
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
                          <span>690 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yield Strength</span>
                          <span>283 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Elongation</span>
                          <span>40% min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hardness</span>
                          <span>≤ 230 HB</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Density</span>
                          <span>8.89 g/cm³</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Melting Point</span>
                          <span>1325-1370°C</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Properties for Hastelloy C276</p>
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
                          <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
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
                        <p className="text-sm text-gray-600">B574, B575, B619, B622, B626</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASME Standards</h4>
                        <p className="text-sm text-gray-600">SB574, SB575, SB619, SB622</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">International</h4>
                        <p className="text-sm text-gray-600">UNS N10276, DIN 2.4819</p>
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
                    className="block p-3 border rounded-lg hover:bg-purple-50 hover:border-purple-200 transition-colors"
                  >
                    <span className="text-sm font-medium text-purple-900">{product.name}</span>
                    <ArrowRight className="h-4 w-4 float-right mt-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-purple-900 text-white">
              <CardHeader>
                <CardTitle>Chemical Compatibility</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  Verify Hastelloy compatibility with your specific chemical environment.
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Chemical Consultation
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
