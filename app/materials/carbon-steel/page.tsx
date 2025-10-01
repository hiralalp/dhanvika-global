import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Phone } from "lucide-react"
import Link from "next/link"

export default function CarbonSteelPage() {
  const grades = [
    "A106 Gr B",
    "A53 Gr B",
    "A333 Gr 6",
    "A335 P11",
    "A335 P22",
    "A335 P91",
    "A335 P92",
    "A179",
    "A192",
    "A210",
  ]

  const applications = [
    "Oil & Gas Industry",
    "Power Generation",
    "Petrochemical Plants",
    "Refineries",
    "Boiler Applications",
    "Heat Exchangers",
    "Pressure Vessels",
    "Structural Applications",
  ]

  const products = [
    { name: "Carbon Steel Pipes and Tubes", href: "/products/carbon-steel-pipes-and-tubes" },
    { name: "Carbon Steel Sheets and Plates", href: "/products/carbon-steel-sheets-and-plates" },
    { name: "Carbon Steel Pipe Fittings", href: "/products/carbon-steel-pipe-fittings" },
    { name: "Carbon Steel Flanges", href: "/products/carbon-steel-flanges" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Carbon Steel</h1>
            <p className="text-xl mb-8 opacity-90">
              High-strength carbon steel products designed for demanding industrial applications requiring excellent
              mechanical properties and cost-effectiveness.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-gray-900"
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
                      Carbon steel is a steel alloy where carbon is the main alloying element. It offers excellent
                      strength, durability, and machinability, making it one of the most widely used materials in
                      industrial applications.
                    </p>
                    <p className="text-gray-700">
                      Our carbon steel products are manufactured to stringent quality standards and are ideal for
                      high-pressure and high-temperature applications in various industries.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">Key Benefits</h4>
                        <ul className="text-sm space-y-1">
                          <li>• High strength and toughness</li>
                          <li>• Excellent machinability</li>
                          <li>• Cost-effective solution</li>
                          <li>• Wide temperature range</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-900 mb-2">Quality Features</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Seamless and welded options</li>
                          <li>• Heat treated conditions</li>
                          <li>• Precision dimensions</li>
                          <li>• Full traceability</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Carbon Steel Grades</CardTitle>
                    <CardDescription>
                      Comprehensive range of carbon steel grades for diverse industrial requirements
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {grades.map((grade) => (
                        <div key={grade} className="p-3 border rounded-lg hover:bg-gray-50">
                          <Badge variant="outline" className="mb-2">
                            {grade}
                          </Badge>
                          <p className="text-sm text-gray-600">High-quality grade for critical applications</p>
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
                          <span>Carbon (C)</span>
                          <span>0.25-0.30</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Manganese (Mn)</span>
                          <span>0.29-1.06</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Phosphorus (P)</span>
                          <span>≤ 0.035</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sulfur (S)</span>
                          <span>≤ 0.035</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Silicon (Si)</span>
                          <span>0.10 min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Iron (Fe)</span>
                          <span>Balance</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Typical composition for A106 Gr B</p>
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
                          <span>415 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yield Strength</span>
                          <span>240 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Elongation</span>
                          <span>30% min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hardness</span>
                          <span>≤ 187 HB</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Density</span>
                          <span>7.85 g/cm³</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Melting Point</span>
                          <span>1425-1540°C</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Values for A106 Gr B at room temperature</p>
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
                          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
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
                        <p className="text-sm text-gray-600">A106, A53, A333, A335, A179, A192</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASME Standards</h4>
                        <p className="text-sm text-gray-600">SA106, SA53, SA333, SA335</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">International</h4>
                        <p className="text-sm text-gray-600">EN, DIN, JIS, GOST</p>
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
                    className="block p-3 border rounded-lg hover:bg-gray-50 hover:border-gray-200 transition-colors"
                  >
                    <span className="text-sm font-medium text-gray-900">{product.name}</span>
                    <ArrowRight className="h-4 w-4 float-right mt-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gray-900 text-white">
              <CardHeader>
                <CardTitle>Technical Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  Get expert guidance on carbon steel selection and specifications.
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Contact Engineer
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
