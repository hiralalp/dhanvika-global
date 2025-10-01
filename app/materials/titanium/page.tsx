import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Phone } from "lucide-react"
import Link from "next/link"

export default function TitaniumPage() {
  const grades = [
    "Grade 1 (CP)",
    "Grade 2 (CP)",
    "Grade 3 (CP)",
    "Grade 4 (CP)",
    "Grade 5 (Ti-6Al-4V)",
    "Grade 7",
    "Grade 9 (Ti-3Al-2.5V)",
    "Grade 12",
  ]

  const applications = [
    "Aerospace Industry",
    "Medical Implants",
    "Chemical Processing",
    "Marine Applications",
    "Power Generation",
    "Automotive Industry",
    "Sports Equipment",
    "Architecture",
  ]

  const products = [
    { name: "Titanium Pipes and Tubes", href: "/products/titanium-pipes-and-tubes" },
    { name: "Titanium Sheets and Plates", href: "/products/titanium-sheets-and-plates" },
    { name: "Titanium Pipe Fittings", href: "/products/titanium-pipe-fittings" },
    { name: "Titanium Flanges", href: "/products/titanium-flanges" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Titanium</h1>
            <p className="text-xl mb-8 opacity-90">
              Ultra-high performance titanium alloys combining exceptional strength-to-weight ratio, superior corrosion
              resistance, and biocompatibility for the most demanding applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-slate-900"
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
                      Titanium is a lightweight, high-strength metal known for its exceptional corrosion resistance and
                      biocompatibility. With a strength-to-weight ratio superior to steel and aluminum, titanium is the
                      material of choice for critical applications where performance cannot be compromised.
                    </p>
                    <p className="text-gray-700">
                      Our titanium products serve industries ranging from aerospace and medical to chemical processing
                      and marine applications, offering unmatched performance in environments where conventional
                      materials fail to meet requirements.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-slate-900 mb-2">Exceptional Properties</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Outstanding strength-to-weight ratio</li>
                          <li>• Excellent corrosion resistance</li>
                          <li>• Biocompatibility</li>
                          <li>• High-temperature stability</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">Advanced Applications</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Aerospace components</li>
                          <li>• Medical implants</li>
                          <li>• Chemical equipment</li>
                          <li>• Marine structures</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Titanium Grades</CardTitle>
                    <CardDescription>
                      Comprehensive range of titanium grades for specialized applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {grades.map((grade) => (
                        <div key={grade} className="p-3 border rounded-lg hover:bg-gray-50">
                          <Badge variant="outline" className="mb-2">
                            {grade}
                          </Badge>
                          <p className="text-sm text-gray-600">Premium titanium for critical applications</p>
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
                          <span>Titanium (Ti)</span>
                          <span>Balance</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Aluminum (Al)</span>
                          <span>5.5-6.75</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Vanadium (V)</span>
                          <span>3.5-4.5</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Iron (Fe)</span>
                          <span>≤ 0.40</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Oxygen (O)</span>
                          <span>≤ 0.20</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Carbon (C)</span>
                          <span>≤ 0.08</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Composition for Grade 5 (Ti-6Al-4V)</p>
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
                          <span>895 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yield Strength</span>
                          <span>828 MPa min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Elongation</span>
                          <span>10% min</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hardness</span>
                          <span>≤ 334 HB</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Density</span>
                          <span>4.43 g/cm³</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Melting Point</span>
                          <span>1660°C</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">*Properties for Grade 5 (Ti-6Al-4V)</p>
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
                          <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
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
                        <p className="text-sm text-gray-600">B337, B338, B348, B381, B861</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">ASME Standards</h4>
                        <p className="text-sm text-gray-600">SB337, SB338, SB348, SB381</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">Medical/Aerospace</h4>
                        <p className="text-sm text-gray-600">AMS 4928, ISO 5832-3, NACE</p>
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
                    className="block p-3 border rounded-lg hover:bg-slate-50 hover:border-slate-200 transition-colors"
                  >
                    <span className="text-sm font-medium text-slate-900">{product.name}</span>
                    <ArrowRight className="h-4 w-4 float-right mt-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-900 text-white">
              <CardHeader>
                <CardTitle>Premium Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  Get certified titanium materials for aerospace, medical, and critical applications.
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Premium Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
