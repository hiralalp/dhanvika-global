import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download, Shield, Calculator } from "lucide-react"
import Link from "next/link"

export default function NickelAlloyPipesPage() {
  const grades = [
    {
      grade: "Nickel 200",
      description: "Commercially pure nickel with excellent corrosion resistance and good mechanical properties",
      applications: ["Chemical Processing", "Electronics", "Aerospace", "Food Processing"],
      chemicalComposition: {
        Nickel: "99.0% min",
        Carbon: "0.15% max",
        Copper: "0.25% max",
        Iron: "0.40% max",
        Manganese: "0.35% max",
        Silicon: "0.35% max",
        Sulfur: "0.01% max",
      },
      mechanicalProperties: {
        tensileStrength: "380 MPa min",
        yieldStrength: "103 MPa min",
        elongation: "35% min",
        hardness: "120 HB max",
      },
      temperatureRange: "-196°C to 315°C",
    },
    {
      grade: "Nickel 201",
      description: "Low carbon version of Nickel 200 for applications requiring resistance to graphitization",
      applications: ["High Temperature Service", "Chemical Equipment", "Electronic Components", "Caustic Handling"],
      chemicalComposition: {
        Nickel: "99.0% min",
        Carbon: "0.02% max",
        Copper: "0.25% max",
        Iron: "0.40% max",
        Manganese: "0.35% max",
        Silicon: "0.35% max",
        Sulfur: "0.01% max",
      },
      mechanicalProperties: {
        tensileStrength: "380 MPa min",
        yieldStrength: "103 MPa min",
        elongation: "35% min",
        hardness: "120 HB max",
      },
      temperatureRange: "-196°C to 650°C",
    },
    {
      grade: "Alloy 400 (Monel 400)",
      description: "Nickel-copper alloy with excellent corrosion resistance in marine and chemical environments",
      applications: ["Marine Hardware", "Chemical Processing", "Oil Refining", "Valve Components"],
      chemicalComposition: {
        Nickel: "63.0% min",
        Copper: "28.0-34.0%",
        Iron: "2.5% max",
        Manganese: "2.0% max",
        Carbon: "0.3% max",
        Silicon: "0.5% max",
        Sulfur: "0.024% max",
      },
      mechanicalProperties: {
        tensileStrength: "550 MPa min",
        yieldStrength: "240 MPa min",
        elongation: "35% min",
        hardness: "140 HB max",
      },
      temperatureRange: "-196°C to 480°C",
    },
    {
      grade: "Alloy 600 (Inconel 600)",
      description: "Nickel-chromium alloy with excellent high temperature strength and oxidation resistance",
      applications: ["Nuclear Reactors", "Heat Treatment", "Chemical Processing", "Aerospace"],
      chemicalComposition: {
        Nickel: "72.0% min",
        Chromium: "14.0-17.0%",
        Iron: "6.0-10.0%",
        Carbon: "0.15% max",
        Manganese: "1.0% max",
        Silicon: "0.5% max",
        Sulfur: "0.015% max",
      },
      mechanicalProperties: {
        tensileStrength: "550 MPa min",
        yieldStrength: "240 MPa min",
        elongation: "30% min",
        hardness: "192 HB max",
      },
      temperatureRange: "-196°C to 1095°C",
    },
  ]

  const specifications = [
    "ASTM B161 - Nickel Seamless Pipe and Tube",
    "ASTM B167 - Nickel-Chromium-Iron Alloys Seamless Pipe and Tube",
    "ASTM B163 - Seamless Nickel and Nickel Alloy Condenser and Heat Exchanger Tubes",
    "ASTM B165 - Nickel-Copper Alloy Seamless Pipe and Tube",
    "ASME SB161 - Nickel Seamless Pipe and Tube",
    "ASME SB167 - Nickel-Chromium-Iron Alloys Seamless Pipe and Tube",
    "DIN 17751 - Seamless Circular Tubes of Nickel and Nickel Alloys",
  ]

  const corrosionChart = [
    { environment: "Hydrochloric Acid", nickel200: "Excellent", alloy400: "Good", alloy600: "Fair" },
    { environment: "Sulfuric Acid", nickel200: "Good", alloy400: "Fair", alloy600: "Good" },
    { environment: "Caustic Solutions", nickel200: "Excellent", alloy400: "Excellent", alloy600: "Excellent" },
    { environment: "Seawater", nickel200: "Good", alloy400: "Excellent", alloy600: "Good" },
    { environment: "High Temperature Oxidation", nickel200: "Fair", alloy400: "Fair", alloy600: "Excellent" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Nickel Alloy Pipes and Tubes</h1>
            <p className="text-xl text-blue-100">
              Superior corrosion resistance and high-temperature performance with nickel and nickel alloy pipes for
              extreme chemical and aerospace applications.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Exceptional Nickel Alloy Pipes</h2>
              <p className="text-lg text-gray-700 mb-6">
                Nickel and nickel alloys offer exceptional corrosion resistance, particularly in reducing environments,
                and maintain their strength at elevated temperatures. These materials are essential for applications in
                chemical processing, aerospace, nuclear, and marine industries where standard materials fail.
              </p>
              <p className="text-gray-700 mb-6">
                Our nickel alloy pipes are manufactured to ASTM B161, B167, and B163 standards, ensuring superior
                quality and performance. From commercially pure nickel to complex nickel-chromium-iron alloys, we
                provide solutions for the most demanding applications.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASTM B161/B167 Certified</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Extreme Corrosion Resistance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>High Temperature Stability</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Nuclear Grade Available</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/pipes-and-tubes/nickel-alloy-200-201-Pipes.jpg"
                alt="Nickel alloy pipes"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="grades" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="grades">Grades</TabsTrigger>
              <TabsTrigger value="corrosion">Corrosion Resistance</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="applications">Applications</TabsTrigger>
            </TabsList>

            <TabsContent value="grades" className="mt-8">
              <div className="space-y-8">
                {grades.map((grade, index) => (
                  <Card key={index}>
                    <CardContent className="p-8">
                      <div className="grid lg:grid-cols-2 gap-8">
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="text-2xl font-semibold">{grade.grade}</h3>
                            <Badge variant="outline">Available</Badge>
                          </div>
                          <p className="text-gray-600 mb-6">{grade.description}</p>

                          <div className="mb-6">
                            <h4 className="font-medium mb-3">Key Applications:</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {grade.applications.map((app, appIndex) => (
                                <div key={appIndex} className="text-sm text-gray-600 flex items-center">
                                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                                  {app}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium mb-3">Chemical Composition (%):</h4>
                            <div className="space-y-2">
                              {Object.entries(grade.chemicalComposition).map(([element, percentage]) => (
                                <div key={element} className="flex justify-between text-sm">
                                  <span className="text-gray-600">{element}:</span>
                                  <span className="font-medium">{percentage}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-3">Mechanical Properties:</h4>
                          <div className="space-y-3">
                            {Object.entries(grade.mechanicalProperties).map(([property, value]) => (
                              <div key={property} className="flex justify-between">
                                <span className="text-gray-600 capitalize">
                                  {property.replace(/([A-Z])/g, " $1").trim()}:
                                </span>
                                <span className="font-medium">{value}</span>
                              </div>
                            ))}
                          </div>

                          <div className="mt-6">
                            <h4 className="font-medium mb-2 flex items-center">
                              <Shield className="w-4 h-4 mr-2 text-green-600" />
                              Service Temperature Range:
                            </h4>
                            <div className="text-lg font-semibold text-green-600">{grade.temperatureRange}</div>
                          </div>

                          <div className="mt-6 p-4 bg-green-50 rounded-lg">
                            <h5 className="font-medium text-green-900 mb-2">Key Benefits:</h5>
                            <div className="space-y-1 text-sm text-green-700">
                              <div>• Exceptional corrosion resistance</div>
                              <div>• High temperature stability</div>
                              <div>• Excellent mechanical properties</div>
                              <div>• Non-magnetic properties</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="corrosion" className="mt-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Corrosion Resistance Comparison</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-3 text-left">Environment</th>
                          <th className="border border-gray-300 p-3 text-center">Nickel 200</th>
                          <th className="border border-gray-300 p-3 text-center">Alloy 400</th>
                          <th className="border border-gray-300 p-3 text-center">Alloy 600</th>
                        </tr>
                      </thead>
                      <tbody>
                        {corrosionChart.map((data, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                            <td className="border border-gray-300 p-3 text-sm">{data.environment}</td>
                            <td className="border border-gray-300 p-3 text-center text-sm">
                              <Badge
                                variant={
                                  data.nickel200 === "Excellent"
                                    ? "default"
                                    : data.nickel200 === "Good"
                                      ? "secondary"
                                      : "outline"
                                }
                                className="text-xs"
                              >
                                {data.nickel200}
                              </Badge>
                            </td>
                            <td className="border border-gray-300 p-3 text-center text-sm">
                              <Badge
                                variant={
                                  data.alloy400 === "Excellent"
                                    ? "default"
                                    : data.alloy400 === "Good"
                                      ? "secondary"
                                      : "outline"
                                }
                                className="text-xs"
                              >
                                {data.alloy400}
                              </Badge>
                            </td>
                            <td className="border border-gray-300 p-3 text-center text-sm">
                              <Badge
                                variant={
                                  data.alloy600 === "Excellent"
                                    ? "default"
                                    : data.alloy600 === "Good"
                                      ? "secondary"
                                      : "outline"
                                }
                                className="text-xs"
                              >
                                {data.alloy600}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Special Properties</h3>
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Nickel 200/201</h4>
                      <div className="text-sm text-blue-700">
                        • Excellent resistance to caustic solutions
                        <br />• Good thermal and electrical conductivity
                        <br />• Non-magnetic at all temperatures
                        <br />• Low gas content for electronic applications
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Alloy 400 (Monel)</h4>
                      <div className="text-sm text-green-700">
                        • Outstanding resistance to seawater
                        <br />• Excellent resistance to hydrofluoric acid
                        <br />• Good strength and toughness
                        <br />• Spark-resistant properties
                      </div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-900 mb-2">Alloy 600 (Inconel)</h4>
                      <div className="text-sm text-purple-700">
                        • Excellent high-temperature oxidation resistance
                        <br />• Good resistance to carburization
                        <br />• Maintains strength at elevated temperatures
                        <br />• Nuclear reactor applications
                      </div>
                    </div>
                  </div>
                </div>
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
                  <h3 className="text-xl font-semibold mb-4">Available Sizes</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Outside Diameter: 1/8" to 12" (3.17mm to 305mm)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Wall Thickness: 0.035" to 1" (0.89mm to 25.4mm)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Length: Up to 12 meters (40 feet)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Condition: Annealed, Cold Worked</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Surface: Bright Annealed, Pickled</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="applications" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Chemical Processing</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Caustic handling systems</div>
                      <div>• Acid processing equipment</div>
                      <div>• Reactor vessels and piping</div>
                      <div>• Heat exchanger tubes</div>
                      <div>• Distillation columns</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Aerospace</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Jet engine components</div>
                      <div>• Rocket motor cases</div>
                      <div>• Heat shields</div>
                      <div>• Fuel system components</div>
                      <div>• Exhaust systems</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Nuclear Industry</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Steam generator tubes</div>
                      <div>• Reactor vessel internals</div>
                      <div>• Control rod components</div>
                      <div>• Primary loop piping</div>
                      <div>• Fuel handling equipment</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Marine Applications</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Seawater piping systems</div>
                      <div>• Propeller shafts</div>
                      <div>• Pump components</div>
                      <div>• Valve trim</div>
                      <div>• Heat exchanger tubes</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Electronics</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Electronic components</div>
                      <div>• Lead wires</div>
                      <div>• Cathode ray tubes</div>
                      <div>• Magnetron components</div>
                      <div>• Vacuum tube elements</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Food Processing</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Food handling equipment</div>
                      <div>• Dairy processing systems</div>
                      <div>• Beverage production</div>
                      <div>• Caustic cleaning systems</div>
                      <div>• Heat treatment equipment</div>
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
          <h2 className="text-3xl font-bold mb-4">Need Nickel Alloy Pipes?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, material certificates, and pricing for our nickel alloy pipes range.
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
            <Button
              size="lg"
              variant="outline"
              className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
            >
              <Calculator className="mr-2 h-5 w-5" />
              <Link href="/metal-calculator">Weight Calculator</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
