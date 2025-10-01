import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Phone } from "lucide-react"
import Link from "next/link"

export default function NickelAlloyPage() {
  const grades = [
    "Monel 400",
    "Monel 500",
    "Inconel 600",
    "Inconel 625",
    "Inconel 686",
    "Inconel 718",
    "Inconel 825",
    "Incoloy 800",
    "Incoloy 825",
    "Hastelloy C276",
  ]

  const applications = [
    "Chemical Processing",
    "Marine Engineering",
    "Aerospace Industry",
    "Nuclear Applications",
    "High-Temperature Service",
    "Corrosive Environments",
    "Heat Exchangers",
    "Pressure Vessels",
  ]

  const products = [
    { name: "Nickel Alloy Pipes and Tubes", href: "/products/nickel-alloy-pipes-and-tubes" },
    { name: "Nickel Alloy Sheets and Plates", href: "/products/nickel-alloy-sheets-and-plates" },
    { name: "Nickel Alloy Pipe Fittings", href: "/products/nickel-alloy-pipe-fittings" },
    { name: "Nickel Alloy Flanges", href: "/products/nickel-alloy-flanges" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nickel Alloy</h1>
            <p className="text-xl mb-8 opacity-90">
              Superior nickel alloy products offering exceptional corrosion resistance, high-temperature performance,
              and reliability in the most challenging environments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-emerald-900"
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
                      Nickel alloys are specialized materials that combine nickel with other elements to create superior
                      performance in extreme environments. These alloys offer exceptional resistance to corrosion,
                      oxidation, and high temperatures.
                    </p>
                    <p className="text-gray-700">
                      Our nickel alloy products are engineered for the most demanding applications where standard
                      materials would fail, providing reliable performance in aerospace, chemical processing, and marine
                      environments.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-emerald-900 mb-2">Superior Properties</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Outstanding corrosion resistance</li>
                          <li>• High-temperature stability</li>
                          <li>• Excellent mechanical properties</li>
                          <li>• Resistance to stress corrosion</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">Quality Standards</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Premium grade materials</li>
                          <li>• Comprehensive testing</li>
                          <li>• Full material traceability</li>
                          <li>• International certifications</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Nickel Alloy Grades</CardTitle>
                    <CardDescription>Comprehensive selection of high-performance nickel alloy grades</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {grades.map((grade) => (
                        <div key={grade} className="p-3 border rounded-lg hover:bg-gray-50">
                          <Badge variant="outline" className="mb-2">
                            {grade}
                          </Badge>
                          <p className="text-sm text-gray-600">Premium alloy for demanding applications</p>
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
                          <span>58-70</span>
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
                          <span>Iron (Fe)</span>
                          <span>≤ 5.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Carbon (C)</span>
                          <span>≤ 0.01</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tungsten (W)</span>
                          <span>3-4.5</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Typical composition for Hastelloy C276</p>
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
                          <span>690-790 MPa</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yield Strength</span>
                          <span>283-345 MPa</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Elongation</span>
                          <span>40-68%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hardness</span>
                          <span>≤ 230 HB</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Density</span>
                          <span>8.9 g/cm³</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Melting Point</span>
                          <span>1325-1370°C</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Values may vary by specific alloy</p>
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
                          <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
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
                        <p className="text-sm text-gray-600">B161, B163, B164, B165, B619, B622</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASME Standards</h4>
                        <p className="text-sm text-gray-600">SB161, SB163, SB164, SB165</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">International</h4>
                        <p className="text-sm text-gray-600">EN, DIN, JIS, UNS</p>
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
                    className="block p-3 border rounded-lg hover:bg-emerald-50 hover:border-emerald-200 transition-colors"
                  >
                    <span className="text-sm font-medium text-emerald-900">{product.name}</span>
                    <ArrowRight className="h-4 w-4 float-right mt-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-emerald-900 text-white">
              <CardHeader>
                <CardTitle>Alloy Selection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  Need help selecting the right nickel alloy for your specific application?
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Consult Expert
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
