import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Phone } from "lucide-react"
import Link from "next/link"

export default function StainlessSteelPage() {
  const grades = [
    "304",
    "304L",
    "316",
    "316L",
    "316Ti",
    "317L",
    "321",
    "347",
    "310",
    "310S",
    "309",
    "309S",
    "904L",
    "254SMO",
    "AL6XN",
  ]

  const applications = [
    "Chemical Processing",
    "Food & Beverage",
    "Pharmaceutical",
    "Marine Applications",
    "Architecture",
    "Automotive",
    "Oil & Gas",
    "Power Generation",
  ]

  const products = [
    { name: "Stainless Steel Pipes and Tubes", href: "/products/stainless-steel-pipes-and-tubes" },
    { name: "Stainless Steel Sheets and Plates", href: "/products/stainless-steel-sheets-and-plates" },
    { name: "Stainless Steel Pipe Fittings", href: "/products/stainless-steel-pipe-fittings" },
    { name: "Stainless Steel Flanges", href: "/products/stainless-steel-flanges" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Stainless Steel</h1>
            <p className="text-xl mb-8 opacity-90">
              Premium quality stainless steel products offering exceptional corrosion resistance, durability, and
              versatility for diverse industrial applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-900"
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
                      Stainless steel is a corrosion-resistant alloy of iron, chromium, and other elements. The addition
                      of chromium gives stainless steel its unique stain-resistant properties.
                    </p>
                    <p className="text-gray-700">
                      Our stainless steel products are manufactured to the highest quality standards and are suitable
                      for a wide range of industrial applications where corrosion resistance, strength, and durability
                      are essential.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">Key Benefits</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Excellent corrosion resistance</li>
                          <li>• High strength and durability</li>
                          <li>• Easy to clean and maintain</li>
                          <li>• Recyclable and environmentally friendly</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-900 mb-2">Quality Assurance</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Mill Test Certificates</li>
                          <li>• Third-party inspection</li>
                          <li>• Material traceability</li>
                          <li>• Quality documentation</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Stainless Steel Grades</CardTitle>
                    <CardDescription>
                      We supply a comprehensive range of stainless steel grades for various applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      {grades.map((grade) => (
                        <div key={grade} className="p-3 border rounded-lg hover:bg-gray-50">
                          <Badge variant="outline" className="mb-2">
                            {grade}
                          </Badge>
                          <p className="text-sm text-gray-600">
                            High-quality grade suitable for various industrial applications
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
                          <span>Carbon (C)</span>
                          <span>≤ 0.08</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Chromium (Cr)</span>
                          <span>18.0-20.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Nickel (Ni)</span>
                          <span>8.0-12.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Manganese (Mn)</span>
                          <span>≤ 2.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Silicon (Si)</span>
                          <span>≤ 1.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Phosphorus (P)</span>
                          <span>≤ 0.045</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sulfur (S)</span>
                          <span>≤ 0.030</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Typical composition for 304 grade</p>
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
                          <span>515-720 MPa</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yield Strength</span>
                          <span>205-310 MPa</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Elongation</span>
                          <span>40-60%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hardness</span>
                          <span>≤ 200 HB</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Density</span>
                          <span>8.0 g/cm³</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Melting Point</span>
                          <span>1400-1450°C</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Values may vary by grade and condition</p>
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
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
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
                        <p className="text-sm text-gray-600">A213, A249, A269, A312, A358, A409</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASME Standards</h4>
                        <p className="text-sm text-gray-600">SA213, SA249, SA269, SA312</p>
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
                    className="block p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors"
                  >
                    <span className="text-sm font-medium text-blue-900">{product.name}</span>
                    <ArrowRight className="h-4 w-4 float-right mt-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-blue-900 text-white">
              <CardHeader>
                <CardTitle>Need Expert Advice?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  Our material specialists can help you select the right grade for your application.
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Contact Specialist
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
