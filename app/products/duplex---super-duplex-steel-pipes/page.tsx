import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calculator } from "lucide-react"
import Link from "next/link"

export default function DuplexSuperDuplexSteelPipesPage() {
  const grades = [
    {
      grade: "S32205 (2205)",
      uns: "S32205",
      composition: "22Cr-5Ni-3Mo-N",
      pren: "35",
      applications: ["Oil & Gas", "Chemical Processing", "Marine"],
    },
    {
      grade: "S32750 (2507)",
      uns: "S32750",
      composition: "25Cr-7Ni-4Mo-N",
      pren: "42",
      applications: ["Offshore", "Desalination", "Pulp & Paper"],
    },
    {
      grade: "S32760 (Zeron 100)",
      uns: "S32760",
      composition: "25Cr-7Ni-3.5Mo-0.5W-N",
      pren: "42",
      applications: ["Seawater Systems", "FGD Systems", "Chemical Tankers"],
    },
  ]

  const specifications = [
    { standard: "ASTM A790", description: "Seamless and Welded Ferritic/Austenitic Stainless Steel Pipe" },
    { standard: "ASTM A928", description: "Ferritic/Austenitic (Duplex) Stainless Steel Pipe Electric Fusion Welded" },
    {
      standard: "ASME SA790",
      description: "ASME Specification for Seamless and Welded Ferritic/Austenitic Stainless Steel Pipe",
    },
    {
      standard: "EN 10216-5",
      description: "Seamless steel tubes for pressure purposes - Technical delivery conditions",
    },
    {
      standard: "NACE MR0175",
      description: "Materials for use in H2S-containing Environments in Oil and Gas Production",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-2 mb-4">
              <Badge variant="secondary">Duplex Steel</Badge>
              <Badge variant="secondary">Super Duplex Steel</Badge>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Duplex & Super Duplex Steel Pipes</h1>
            <p className="text-xl text-blue-100 mb-8">
              High-strength, corrosion-resistant duplex and super duplex steel pipes for demanding applications in oil &
              gas, chemical processing, and marine environments.
            </p>
            <div className="flex flex-wrap gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="w-5 h-5 mr-2" />
                Request Quote
              </Button>
            </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
                asChild
              >
                <a href="/dhanvika_global_catalog.pdf" download>
                  <Download className="w-5 h-5 mr-2" />
                  Download Catalog
                </a>
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
              >
                <Calculator className="w-5 h-5 mr-2" />
                <Link href="/metal-calculator">
                Weight Calculator
                </Link>
                
              </Button>
            
              
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="grades">Grades</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="applications">Applications</TabsTrigger>
              <TabsTrigger value="sizes">Sizes</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Duplex & Super Duplex Steel Pipes</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      Duplex and Super Duplex stainless steel pipes offer exceptional strength and corrosion resistance,
                      making them ideal for challenging environments. These pipes combine the benefits of austenitic and
                      ferritic stainless steels.
                    </p>
                    <p>
                      With approximately 50% ferrite and 50% austenite microstructure, duplex steels provide superior
                      mechanical properties and excellent resistance to stress corrosion cracking, pitting, and crevice
                      corrosion.
                    </p>
                    <p>
                      Our duplex and super duplex steel pipes are manufactured to the highest quality standards and are
                      available in various grades including 2205, 2507, and Zeron 100.
                    </p>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• High strength-to-weight ratio</li>
                      <li>• Excellent corrosion resistance</li>
                      <li>• Superior resistance to stress corrosion cracking</li>
                      <li>• Good weldability and formability</li>
                      <li>• Cost-effective alternative to super austenitic grades</li>
                      <li>• Wide temperature service range</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <Image
                    src="/pipes-and-tubes/duplex-superduplex-steel-s31803-pipes-tubes.jpg"
                    alt="Duplex Steel Pipes"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="grades" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Available Grades</h2>
              <div className="grid gap-6">
                {grades.map((grade, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="grid lg:grid-cols-4 gap-4">
                        <div>
                          <h3 className="font-semibold text-lg text-blue-900">{grade.grade}</h3>
                          <p className="text-sm text-gray-600">UNS: {grade.uns}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Composition</p>
                          <p className="text-sm text-gray-600">{grade.composition}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">PREN</p>
                          <p className="text-sm text-gray-600">{grade.pren}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Key Applications</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {grade.applications.map((app, appIndex) => (
                              <Badge key={appIndex} variant="outline" className="text-xs">
                                {app}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Standards & Specifications</h2>
              <div className="grid gap-4">
                {specifications.map((spec, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-blue-900">{spec.standard}</h3>
                          <p className="text-sm text-gray-600 mt-1">{spec.description}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="applications" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Applications</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    industry: "Oil & Gas",
                    applications: ["Offshore platforms", "Subsea pipelines", "Process piping", "Heat exchangers"],
                  },
                  {
                    industry: "Chemical Processing",
                    applications: ["Reactor vessels", "Process piping", "Heat exchangers", "Storage tanks"],
                  },
                  {
                    industry: "Marine",
                    applications: ["Seawater systems", "Ballast water systems", "Fire fighting systems", "Deck piping"],
                  },
                  {
                    industry: "Desalination",
                    applications: ["RO systems", "Brine handling", "Seawater intake", "Product water systems"],
                  },
                  {
                    industry: "Pulp & Paper",
                    applications: ["Bleach plants", "Digesters", "Washers", "Screening equipment"],
                  },
                  {
                    industry: "Power Generation",
                    applications: ["FGD systems", "Cooling water systems", "Condensers", "Steam systems"],
                  },
                ].map((item, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg text-blue-900 mb-3">{item.industry}</h3>
                      <ul className="space-y-1">
                        {item.applications.map((app, appIndex) => (
                          <li key={appIndex} className="text-sm text-gray-600">
                            • {app}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="sizes" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Available Sizes</h2>
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Seamless Pipes</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Outside Diameter:</strong> 1/8" to 30" (6mm to 762mm)
                      </p>
                      <p>
                        <strong>Wall Thickness:</strong> SCH 5S to SCH XXS
                      </p>
                      <p>
                        <strong>Length:</strong> Up to 12 meters (Random/Fixed)
                      </p>
                      <p>
                        <strong>End Finish:</strong> Plain End, Beveled End
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Welded Pipes</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Outside Diameter:</strong> 1/2" to 48" (15mm to 1219mm)
                      </p>
                      <p>
                        <strong>Wall Thickness:</strong> SCH 5S to SCH 80S
                      </p>
                      <p>
                        <strong>Length:</strong> Up to 12 meters (Random/Fixed)
                      </p>
                      <p>
                        <strong>End Finish:</strong> Plain End, Beveled End
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="properties" className="mt-8">
              <h2 className="text-3xl font-bold mb-6">Mechanical Properties</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 p-3 text-left">Grade</th>
                      <th className="border border-gray-300 p-3 text-left">Tensile Strength (MPa)</th>
                      <th className="border border-gray-300 p-3 text-left">Yield Strength (MPa)</th>
                      <th className="border border-gray-300 p-3 text-left">Elongation (%)</th>
                      <th className="border border-gray-300 p-3 text-left">Hardness (HRC)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 p-3">S32205 (2205)</td>
                      <td className="border border-gray-300 p-3">620-880</td>
                      <td className="border border-gray-300 p-3">450 min</td>
                      <td className="border border-gray-300 p-3">25 min</td>
                      <td className="border border-gray-300 p-3">31 max</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 p-3">S32750 (2507)</td>
                      <td className="border border-gray-300 p-3">750-950</td>
                      <td className="border border-gray-300 p-3">550 min</td>
                      <td className="border border-gray-300 p-3">15 min</td>
                      <td className="border border-gray-300 p-3">32 max</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 p-3">S32760 (Zeron 100)</td>
                      <td className="border border-gray-300 p-3">750-950</td>
                      <td className="border border-gray-300 p-3">550 min</td>
                      <td className="border border-gray-300 p-3">25 min</td>
                      <td className="border border-gray-300 p-3">32 max</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Get competitive pricing and fast delivery on duplex and super duplex steel pipes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Request Quote Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-blue-900 hover:bg-white hover:text-blue-900">
              Technical Support
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
