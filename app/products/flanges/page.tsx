import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download } from "lucide-react"

export default function FlangesPage() {
  const flangeTypes = [
    {
      title: "Weld Neck Flanges",
      description: "High-pressure applications with excellent stress distribution and fatigue resistance.",
      image: "/flanges/steel-weld-neck-flange.jpg?height=300&width=400",
      href: "/products/weld-neck-flanges",
      features: ["High Pressure Rating", "Excellent Stress Distribution", "Long Tapered Hub", "Smooth Bore"],
      applications: ["High Pressure Systems", "Critical Applications", "Power Plants", "Refineries"],
    },
    {
      title: "Slip-On Flanges",
      description: "Cost-effective solution for low to medium pressure applications with easy installation.",
      image: "/flanges/steel-slip-on-flange.jpg?height=300&width=400",
      href: "/products/slip-on-flanges",
      features: ["Easy Installation", "Cost Effective", "Low to Medium Pressure", "Fillet Welded"],
      applications: ["Water Systems", "HVAC", "General Piping", "Low Pressure Applications"],
    },
    {
      title: "Blind Flanges",
      description: "Complete closure of piping systems for testing, inspection, and future expansion.",
      image: "/flanges/steel-blind-flange.jpg?height=300&width=400",
      href: "/products/blind-flanges",
      features: ["Complete Closure", "Pressure Testing", "Easy Access", "Future Expansion"],
      applications: ["System Testing", "Maintenance Access", "Pipeline Closure", "Pressure Testing"],
    },
    {
      title: "Socket Weld Flanges",
      description: "Small bore piping applications with excellent strength and leak-proof connections.",
      image: "/flanges/steel-socketweld-flanges.jpg?height=300&width=400",
      href: "/products/socket-weld-flanges",
      features: ["Small Bore Applications", "High Strength", "Leak Proof", "Smooth Internal Flow"],
      applications: ["Instrumentation", "Small Bore Piping", "High Pressure Systems", "Chemical Plants"],
    },
    {
      title: "Threaded Flanges",
      description: "Non-welded connections for applications where welding is not feasible or desired.",
      image: "/flanges/steel-threaded-flange.jpg?height=300&width=400",
      href: "/products/threaded-flanges",
      features: ["No Welding Required", "Easy Installation", "Removable", "NPT Threads"],
      applications: ["Temporary Connections", "Maintenance Systems", "Low Pressure", "Non-Critical Applications"],
    },
    {
      title: "Lap Joint Flanges",
      description: "Used with stub ends for easy alignment and frequent dismantling requirements.",
      image: "/flanges/steel-forged-flanges.jpg?height=300&width=400",
      href: "/products/lap-joint-flanges",
      features: ["Easy Alignment", "Frequent Dismantling", "Cost Effective", "Stub End Compatible"],
      applications: ["Frequent Maintenance", "Alignment Critical", "Dissimilar Materials", "Expansion Joints"],
    },
  ]

  const pressureRatings = [
    { class: "150", pressure: "1.4 MPa", temperature: "38°C" },
    { class: "300", pressure: "5.1 MPa", temperature: "38°C" },
    { class: "600", pressure: "10.2 MPa", temperature: "38°C" },
    { class: "900", pressure: "15.3 MPa", temperature: "38°C" },
    { class: "1500", pressure: "25.5 MPa", temperature: "38°C" },
    { class: "2500", pressure: "42.4 MPa", temperature: "38°C" },
  ]

  const flangeDimensions = [
    { size: '1/2"', class150: "89", class300: "95", class600: "95", boltHoles: "4", boltSize: "M12" },
    { size: '3/4"', class150: "98", class300: "117", class600: "117", boltHoles: "4", boltSize: "M12" },
    { size: '1"', class150: "108", class300: "124", class600: "124", boltHoles: "4", boltSize: "M12" },
    { size: '1-1/4"', class150: "117", class300: "133", class600: "133", boltHoles: "4", boltSize: "M12" },
    { size: '1-1/2"', class150: "127", class300: "146", class600: "146", boltHoles: "4", boltSize: "M12" },
    { size: '2"', class150: "152", class300: "165", class600: "165", boltHoles: "4", boltSize: "M16" },
    { size: '2-1/2"', class150: "178", class300: "190", class600: "190", boltHoles: "4", boltSize: "M16" },
    { size: '3"', class150: "190", class300: "210", class600: "210", boltHoles: "4", boltSize: "M16" },
    { size: '4"', class150: "229", class300: "254", class600: "273", boltHoles: "8", boltSize: "M16" },
    { size: '6"', class150: "279", class300: "318", class600: "356", boltHoles: "8", boltSize: "M20" },
    { size: '8"', class150: "343", class300: "381", class600: "419", boltHoles: "8", boltSize: "M20" },
    { size: '10"', class150: "406", class300: "445", class600: "508", boltHoles: "12", boltSize: "M22" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Flanges</h1>
            <p className="text-xl text-blue-100">
              Complete range of flanges in stainless steel, carbon steel, and specialty alloys meeting ASME B16.5,
              B16.47, and international standards for all pressure classes.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Quality Flanges</h2>
              <p className="text-lg text-gray-700 mb-6">
                Dhanvika Global offers a comprehensive range of flanges manufactured to ASME B16.5, ASME B16.47, DIN,
                and JIS standards. Our flanges are available in various pressure classes from 150# to 2500# and in sizes
                ranging from 1/2" to 60".
              </p>
              <p className="text-gray-700 mb-6">
                All flanges are precision machined with smooth finish and accurate dimensions. We supply flanges in
                forged and plate cut construction with complete material test certificates and third-party inspection
                reports when required.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASME B16.5 Certified</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>All Pressure Classes</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Precision Machined</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Complete Documentation</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/flanges/inconel-flanges.jpg?height=500&width=600"
                alt="Various types of flanges"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flange Types */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Flange Types</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of flanges designed for various applications and pressure requirements
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {flangeTypes.map((flange, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Image
                    src={flange.image || "/placeholder.svg"}
                    alt={flange.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-3">{flange.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{flange.description}</p>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Key Features:</h4>
                      <div className="space-y-1">
                        {flange.features.slice(0, 3).map((feature, featureIndex) => (
                          <div key={featureIndex} className="text-xs text-gray-500">
                            • {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Applications:</h4>
                      <div className="space-y-1">
                        {flange.applications.slice(0, 2).map((app, appIndex) => (
                          <div key={appIndex} className="text-xs text-gray-500">
                            • {app}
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
          <Tabs defaultValue="pressure" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pressure">Pressure Ratings</TabsTrigger>
              <TabsTrigger value="dimensions">Dimensions</TabsTrigger>
              <TabsTrigger value="materials">Materials</TabsTrigger>
            </TabsList>

            <TabsContent value="pressure" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">ASME B16.5 Pressure Classes</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-3 text-left">Class</th>
                          <th className="border border-gray-300 p-3 text-left">Pressure</th>
                          <th className="border border-gray-300 p-3 text-left">Temperature</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pressureRatings.map((rating, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                            <td className="border border-gray-300 p-3 font-medium">{rating.class}#</td>
                            <td className="border border-gray-300 p-3">{rating.pressure}</td>
                            <td className="border border-gray-300 p-3">{rating.temperature}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Standards Compliance</h3>
                  <div className="space-y-3">
                    {[
                      "ASME B16.5 - Pipe Flanges and Flanged Fittings",
                      "ASME B16.47 - Large Diameter Steel Flanges",
                      "ASTM A105 - Carbon Steel Forgings",
                      "ASTM A182 - Forged or Rolled Alloy and Stainless Steel",
                      "ASTM A350 - Carbon and Low-Alloy Steel Forgings",
                      "DIN 2527/2566/2573 - European Standards",
                      "JIS B2220 - Japanese Industrial Standards",
                      "BS 4504 - British Standards",
                    ].map((standard, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{standard}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="dimensions" className="mt-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-3 text-left">Size</th>
                      <th className="border border-gray-300 p-3 text-left">Class 150</th>
                      <th className="border border-gray-300 p-3 text-left">Class 300</th>
                      <th className="border border-gray-300 p-3 text-left">Class 600</th>
                      <th className="border border-gray-300 p-3 text-left">Bolt Holes</th>
                      <th className="border border-gray-300 p-3 text-left">Bolt Size</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flangeDimensions.map((dim, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                        <td className="border border-gray-300 p-3 font-medium">{dim.size}</td>
                        <td className="border border-gray-300 p-3">{dim.class150}</td>
                        <td className="border border-gray-300 p-3">{dim.class300}</td>
                        <td className="border border-gray-300 p-3">{dim.class600}</td>
                        <td className="border border-gray-300 p-3">{dim.boltHoles}</td>
                        <td className="border border-gray-300 p-3">{dim.boltSize}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 text-sm text-gray-600">
                <p>All dimensions are in millimeters. Outside diameter of flanges as per ASME B16.5.</p>
              </div>
            </TabsContent>

            <TabsContent value="materials" className="mt-8">
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Stainless Steel</h3>
                    <div className="space-y-2 text-sm">
                      <div>• ASTM A182 F304/F304L</div>
                      <div>• ASTM A182 F316/F316L</div>
                      <div>• ASTM A182 F321</div>
                      <div>• ASTM A182 F347</div>
                      <div>• ASTM A182 F904L</div>
                      <div>• ASTM A182 F51 (Duplex)</div>
                      <div>• ASTM A182 F53 (Super Duplex)</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Carbon Steel</h3>
                    <div className="space-y-2 text-sm">
                      <div>• ASTM A105</div>
                      <div>• ASTM A350 LF2</div>
                      <div>• ASTM A350 LF3</div>
                      <div>• ASTM A350 LF6</div>
                      <div>• ASTM A694 F42/F46/F52</div>
                      <div>• ASTM A516 Gr.60/70</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Alloy Steel</h3>
                    <div className="space-y-2 text-sm">
                      <div>• ASTM A182 F11</div>
                      <div>• ASTM A182 F22</div>
                      <div>• ASTM A182 F5</div>
                      <div>• ASTM A182 F9</div>
                      <div>• ASTM A182 F91</div>
                      <div>• ASTM A182 F92</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Flanges?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, pressure ratings, and pricing for our complete flange range.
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
          </div>
        </div>
      </section>
    </div>
  )
}
