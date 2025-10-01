import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download } from "lucide-react"

export default function PipeFittingsPage() {
  const fittingTypes = [
    {
      title: "Stainless Steel Pipe Fittings",
      description: "High-quality stainless steel buttweld fittings in grades 304, 316, 321, 347, and duplex steel.",
      image: "/pipe-fittings/ss-pipe-fittings.jpg?height=300&width=400",
      href: "/products/stainless-steel-pipe-fittings",
      grades: ["SS 304/304L", "SS 316/316L", "SS 321", "SS 347", "SS 904L"],
      types: ["Elbows", "Tees", "Reducers", "Caps", "Stub Ends"],
    },
    {
      title: "Duplex Steel Pipe Fittings",
      description: "Superior strength and corrosion resistance with duplex and super duplex steel fittings.",
      image: "/pipe-fittings/duplex-pipe-fittings.jpg?height=300&width=400",
      href: "/products/duplex-steel-pipe-fittings",
      grades: ["UNS S32205", "UNS S32750", "UNS S32760", "UNS S32950"],
      types: ["90° Elbows", "45° Elbows", "Equal Tees", "Reducing Tees", "Concentric Reducers"],
    },
    {
      title: "Carbon Steel Pipe Fittings",
      description: "Cost-effective carbon steel fittings for general engineering and structural applications.",
      image: "/pipe-fittings/carbon-steel-pipe-fittings.jpg?height=300&width=400",
      href: "/products/carbon-steel-pipe-fittings",
      grades: ["ASTM A234 WPB", "ASTM A420 WPL6", "ASTM A860"],
      types: ["Elbows", "Tees", "Reducers", "Caps", "Cross Fittings"],
    },
    {
      title: "Alloy Steel Pipe Fittings",
      description: "High-temperature and pressure applications with alloy steel fittings.",
      image: "/pipe-fittings/alloy-steel-pipe-fittings.jpg?height=300&width=400",
      href: "/products/alloy-steel-pipe-fittings",
      grades: ["ASTM A234 WP11", "ASTM A234 WP22", "ASTM A234 WP91"],
      types: ["High Temperature Elbows", "Pressure Tees", "Reducers", "Caps"],
    },
    {
      title: "Nickel Alloy Pipe Fittings",
      description: "Exceptional corrosion resistance for extreme chemical environments.",
      image: "/pipe-fittings/nickel-pipe-fittings.jpg?height=300&width=400",
      href: "/products/nickel-alloy-pipe-fittings",
      grades: ["Nickel 200", "Nickel 201", "Alloy 400", "Alloy 600"],
      types: ["Corrosion Resistant Elbows", "Chemical Tees", "Reducers"],
    },
    {
      title: "Inconel Pipe Fittings",
      description: "High-temperature strength and oxidation resistance for demanding applications.",
      image: "/pipe-fittings/inconel-pipe-fittings.jpg?height=300&width=400",
      href: "/products/inconel-pipe-fittings",
      grades: ["Inconel 600", "Inconel 625", "Inconel 718", "Inconel X-750"],
      types: ["High Temp Elbows", "Aerospace Tees", "Heat Exchanger Fittings"],
    },
  ]

  const fittingDimensions = [
    { size: '1/2"', elbowA: "21", elbowB: "16", teeC: "16", teeM: "21", reducerH: "25" },
    { size: '3/4"', elbowA: "25", elbowB: "19", teeC: "19", teeM: "25", reducerH: "25" },
    { size: '1"', elbowA: "32", elbowB: "25", teeC: "25", teeM: "32", reducerH: "32" },
    { size: '1-1/4"', elbowA: "38", elbowB: "29", teeC: "29", teeM: "38", reducerH: "38" },
    { size: '1-1/2"', elbowA: "44", elbowB: "32", teeC: "32", teeM: "44", reducerH: "38" },
    { size: '2"', elbowA: "51", elbowB: "38", teeC: "38", teeM: "51", reducerH: "51" },
    { size: '2-1/2"', elbowA: "64", elbowB: "48", teeC: "48", teeM: "64", reducerH: "64" },
    { size: '3"', elbowA: "76", elbowB: "57", teeC: "57", teeM: "76", reducerH: "64" },
    { size: '4"', elbowA: "102", elbowB: "76", teeC: "76", teeM: "102", reducerH: "89" },
    { size: '6"', elbowA: "152", elbowB: "114", teeC: "114", teeM: "152", reducerH: "114" },
    { size: '8"', elbowA: "203", elbowB: "152", teeC: "152", teeM: "203", reducerH: "152" },
    { size: '10"', elbowA: "254", elbowB: "190", teeC: "190", teeM: "254", reducerH: "178" },
  ]

  const specifications = [
    "ASME B16.9 - Factory-made Wrought Buttwelding Fittings",
    "ASME B16.28 - Wrought Steel Buttwelding Short Radius Elbows",
    "ASTM A403 - Wrought Austenitic Stainless Steel Piping Fittings",
    "ASTM A234 - Piping Fittings of Wrought Carbon Steel and Alloy Steel",
    "ASTM A815 - Wrought Ferritic, Ferritic/Austenitic, and Austenitic Stainless Steel Piping Fittings",
    "MSS SP-43 - Wrought Stainless Steel Butt-Welding Fittings",
    "DIN 2605 - Steel Butt-welding Pipe Fittings",
    "JIS B2313 - Steel Butt-welding Pipe Fittings",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Pipe Fittings</h1>
            <p className="text-xl text-blue-100">
              Comprehensive range of buttweld pipe fittings including elbows, tees, reducers, and caps in stainless
              steel, carbon steel, alloy steel, and specialty materials.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Quality Pipe Fittings</h2>
              <p className="text-lg text-gray-700 mb-6">
                Dhanvika Global supplies a comprehensive range of pipe fittings manufactured to international standards
                including ASME B16.9, ASTM A403, and ASTM A234. Our fittings are designed for seamless integration into
                piping systems across various industries.
              </p>
              <p className="text-gray-700 mb-6">
                Available in seamless and welded construction, our pipe fittings offer excellent dimensional accuracy,
                superior surface finish, and reliable performance in demanding applications. All fittings are supplied
                with complete material test certificates and traceability documentation.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASME B16.9 Certified</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Multiple Material Options</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Custom Sizes Available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Complete Documentation</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/pipe-fittings/ss-pipe-fittings.jpg?height=500&width=600"
                alt="Pipe fittings collection"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Fitting Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of pipe fittings in various materials and specifications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fittingTypes.map((fitting, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Image
                    src={fitting.image || "/placeholder.svg"}
                    alt={fitting.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-3">{fitting.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{fitting.description}</p>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Available Grades:</h4>
                      <div className="flex flex-wrap gap-1">
                        {fitting.grades.slice(0, 3).map((grade, gradeIndex) => (
                          <Badge key={gradeIndex} variant="outline" className="text-xs">
                            {grade}
                          </Badge>
                        ))}
                        {fitting.grades.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{fitting.grades.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Fitting Types:</h4>
                      <div className="space-y-1">
                        {fitting.types.slice(0, 3).map((type, typeIndex) => (
                          <div key={typeIndex} className="text-xs text-gray-500">
                            • {type}
                          </div>
                        ))}
                      </div>
                    </div>

                    
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="types" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="types">Fitting Types</TabsTrigger>
              <TabsTrigger value="dimensions">Dimensions</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
            </TabsList>

            <TabsContent value="types" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold mb-3">Elbows</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• 90° Long Radius</div>
                      <div>• 45° Long Radius</div>
                      <div>• 90° Short Radius</div>
                      <div>• 180° Return Bends</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold mb-3">Tees</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Equal Tees</div>
                      <div>• Reducing Tees</div>
                      <div>• Barred Tees</div>
                      <div>• Lateral Tees</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold mb-3">Reducers</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Concentric Reducers</div>
                      <div>• Eccentric Reducers</div>
                      <div>• Swage Nipples</div>
                      <div>• Reducing Inserts</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold mb-3">Other Fittings</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• End Caps</div>
                      <div>• Stub Ends</div>
                      <div>• Cross Fittings</div>
                      <div>• Lap Joint Stubs</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="dimensions" className="mt-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-3 text-left">Size</th>
                      <th className="border border-gray-300 p-3 text-left">Elbow A</th>
                      <th className="border border-gray-300 p-3 text-left">Elbow B</th>
                      <th className="border border-gray-300 p-3 text-left">Tee C</th>
                      <th className="border border-gray-300 p-3 text-left">Tee M</th>
                      <th className="border border-gray-300 p-3 text-left">Reducer H</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fittingDimensions.map((dim, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                        <td className="border border-gray-300 p-3 font-medium">{dim.size}</td>
                        <td className="border border-gray-300 p-3">{dim.elbowA}</td>
                        <td className="border border-gray-300 p-3">{dim.elbowB}</td>
                        <td className="border border-gray-300 p-3">{dim.teeC}</td>
                        <td className="border border-gray-300 p-3">{dim.teeM}</td>
                        <td className="border border-gray-300 p-3">{dim.reducerH}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 text-sm text-gray-600">
                <p>All dimensions are in millimeters and based on ASME B16.9 standard.</p>
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Standards Compliance</h3>
                  <div className="space-y-3">
                    {specifications.map((spec, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Size Range</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Size Range: 1/2" to 48" (15mm to 1200mm)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Wall Thickness: SCH 5S to SCH XXS</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>End Preparation: Beveled for Welding</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Surface Finish: Pickled & Passivated</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Pipe Fittings?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, pricing, and availability of our pipe fittings range.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              <Link href="/contact">Request Quote</Link>
              
            </Button>
            <Button size="lg" variant="outline" className="border-white text-blue-900 hover:bg-white hover:text-blue-900" asChild>
              <a href="/dhanvika_global_catalog.pdf" download>
                <Download className="w-4 h-4 mr-2" />
                Download Catalog
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-blue-900 hover:bg-white hover:text-blue-900">
            <Link href="/contact">Technical Support</Link>  
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
