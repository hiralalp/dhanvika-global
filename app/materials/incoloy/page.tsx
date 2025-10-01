import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Phone } from "lucide-react"
import Link from "next/link"

export default function IncoloyPage() {
  const grades = [
    "Incoloy 800",
    "Incoloy 800H",
    "Incoloy 800HT",
    "Incoloy 825",
    "Incoloy 925",
    "Incoloy 926",
    "Incoloy 028",
    "Incoloy 330",
  ]

  const applications = [
    "Heat Treatment Equipment",
    "Petrochemical Industry",
    "Nuclear Power Plants",
    "Chemical Processing",
    "High-Temperature Furnaces",
    "Heat Exchangers",
    "Thermal Processing",
    "Power Generation",
  ]

  const products = [
    { name: "Incoloy Pipes and Tubes", href: "/products/incoloy-pipes-and-tubes" },
    { name: "Incoloy Sheets and Plates", href: "/products/incoloy-sheets-and-plates" },
    { name: "Incoloy Pipe Fittings", href: "/products/incoloy-pipe-fittings" },
    { name: "Incoloy Flanges", href: "/products/incoloy-flanges" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-900 to-orange-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Incoloy</h1>
            <p className="text-xl mb-8 opacity-90">
              High-performance Incoloy alloys engineered for exceptional resistance to high-temperature oxidation and
              corrosion in demanding industrial environments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-orange-900"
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
                      Incoloy is a family of nickel-iron-chromium alloys designed for high-temperature service and
                      corrosive environments. These alloys combine the corrosion resistance of stainless steel with the
                      high-temperature strength of nickel-based alloys.
                    </p>
                    <p className="text-gray-700">
                      Our Incoloy products are ideal for applications requiring sustained performance at elevated
                      temperatures while maintaining excellent resistance to oxidation, carburization, and other forms
                      of high-temperature corrosion.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-orange-900 mb-2">High-Temperature Performance</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Excellent oxidation resistance</li>
                          <li>• High creep strength</li>
                          <li>• Thermal fatigue resistance</li>
                          <li>• Carburization resistance</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">Versatile Applications</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Heat treatment equipment</li>
                          <li>• Petrochemical processing</li>
                          <li>• Nuclear applications</li>
                          <li>• Power generation systems</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Incoloy Grades</CardTitle>
                    <CardDescription>
                      Comprehensive range of Incoloy alloys for high-temperature applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {grades.map((grade) => (
                        <div key={grade} className="p-3 border rounded-lg hover:bg-gray-50">
                          <Badge variant="outline" className="mb-2">
                            {grade}
                          </Badge>
                          <p className="text-sm text-gray-600">
                            High-temperature resistant alloy for demanding service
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
                          <span>Nickel (Ni)</span>
                          <span>30-35</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Chromium (Cr)</span>
                          <span>19-23</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Iron (Fe)</span>
                          <span>39.5 min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Carbon (C)</span>
                          <span>0.05-0.10</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Aluminum (Al)</span>
                          <span>0.15-0.60</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Titanium (Ti)</span>
                          <span>0.15-0.60</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Composition for Incoloy 800</p>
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
                          <span>520 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yield Strength</span>
                          <span>205 MPa min</span>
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
                          <span>7.94 g/cm³</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Service Temp</span>
                          <span>Up to 816°C</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Properties for Incoloy 800 at room temperature</p>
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
                          <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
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
                        <p className="text-sm text-gray-600">B407, B514, B515, B163, B166</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASME Standards</h4>
                        <p className="text-sm text-gray-600">SB407, SB514, SB515, SB163</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">International</h4>
                        <p className="text-sm text-gray-600">UNS N08800, DIN 1.4876</p>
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
                    className="block p-3 border rounded-lg hover:bg-orange-50 hover:border-orange-200 transition-colors"
                  >
                    <span className="text-sm font-medium text-orange-900">{product.name}</span>
                    <ArrowRight className="h-4 w-4 float-right mt-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-orange-900 text-white">
              <CardHeader>
                <CardTitle>High-Temperature Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  Get expert guidance on Incoloy selection for your high-temperature applications.
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Temperature Expert
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
