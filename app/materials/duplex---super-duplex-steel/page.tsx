import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Phone } from "lucide-react"
import Link from "next/link"

export default function DuplexSteelPage() {
  const grades = [
    "2205 (S31803)",
    "2507 (S32750)",
    "2304 (S32304)",
    "Zeron 100",
    "SAF 2906",
    "S32760",
    "S32520",
    "S31260",
  ]

  const applications = [
    "Oil & Gas Industry",
    "Chemical Processing",
    "Marine Applications",
    "Desalination Plants",
    "Pulp & Paper",
    "Offshore Platforms",
    "Heat Exchangers",
    "Pressure Vessels",
  ]

  const products = [
    { name: "Duplex Steel Pipes", href: "/products/duplex---super-duplex-steel-pipes" },
    { name: "Duplex Steel Sheets", href: "/products/duplex---super-duplex-steel-sheets" },
    { name: "Duplex Steel Fittings", href: "/products/duplex---super-duplex-steel-fittings" },
    { name: "Duplex Steel Flanges", href: "/products/duplex---super-duplex-steel-flanges" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Duplex & Super Duplex Steel</h1>
            <p className="text-xl mb-8 opacity-90">
              Advanced duplex and super duplex stainless steels offering superior strength, excellent corrosion
              resistance, and outstanding performance in challenging environments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-indigo-900"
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
                      Duplex stainless steels combine the beneficial aspects of both austenitic and ferritic stainless
                      steels. They offer approximately twice the strength of austenitic stainless steels and superior
                      resistance to stress corrosion cracking.
                    </p>
                    <p className="text-gray-700">
                      Super duplex steels provide even higher corrosion resistance and strength, making them ideal for
                      the most demanding applications in offshore, chemical processing, and marine environments.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-indigo-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-indigo-900 mb-2">Superior Properties</h4>
                        <ul className="text-sm space-y-1">
                          <li>• High strength and toughness</li>
                          <li>• Excellent corrosion resistance</li>
                          <li>• Resistance to stress corrosion cracking</li>
                          <li>• Good weldability</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-900 mb-2">Cost Benefits</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Reduced material thickness</li>
                          <li>• Lower lifecycle costs</li>
                          <li>• Extended service life</li>
                          <li>• Reduced maintenance</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Duplex Steel Grades</CardTitle>
                    <CardDescription>Premium duplex and super duplex grades for critical applications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {grades.map((grade) => (
                        <div key={grade} className="p-3 border rounded-lg hover:bg-gray-50">
                          <Badge variant="outline" className="mb-2">
                            {grade}
                          </Badge>
                          <p className="text-sm text-gray-600">
                            High-performance duplex steel for demanding environments
                          </p>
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
                          <span>Chromium (Cr)</span>
                          <span>21-23</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Nickel (Ni)</span>
                          <span>4.5-6.5</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Molybdenum (Mo)</span>
                          <span>2.5-3.5</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Nitrogen (N)</span>
                          <span>0.08-0.20</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Carbon (C)</span>
                          <span>≤ 0.03</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Iron (Fe)</span>
                          <span>Balance</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Composition for 2205 (S31803)</p>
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
                          <span>620 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yield Strength</span>
                          <span>450 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Elongation</span>
                          <span>25% min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hardness</span>
                          <span>≤ 280 HB</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Density</span>
                          <span>7.8 g/cm³</span>
                        </div>
                        <div className="flex justify-between">
                          <span>PREN</span>
                          <span>≥ 35</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Properties for 2205 grade</p>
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
                          <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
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
                        <p className="text-sm text-gray-600">A789, A790, A815, A182, A240</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASME Standards</h4>
                        <p className="text-sm text-gray-600">SA789, SA790, SA815, SA182</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">International</h4>
                        <p className="text-sm text-gray-600">EN 1.4462, UNS S31803</p>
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
                    className="block p-3 border rounded-lg hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
                  >
                    <span className="text-sm font-medium text-indigo-900">{product.name}</span>
                    <ArrowRight className="h-4 w-4 float-right mt-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-indigo-900 text-white">
              <CardHeader>
                <CardTitle>Material Selection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  Choose between duplex and super duplex based on your specific requirements.
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Selection Guide
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
