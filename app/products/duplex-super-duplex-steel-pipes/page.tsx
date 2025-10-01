import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download, Mail, Phone } from "lucide-react"

export default function DuplexSuperDuplexPipesPage() {
  const grades = [
    {
      grade: "UNS S32205 (Duplex 2205)",
      description: "Most widely used duplex grade with excellent strength and corrosion resistance",
      applications: ["Oil & Gas", "Chemical Processing", "Offshore", "Pulp & Paper"],
      chemicalComposition: {
        Carbon: "≤0.03%",
        Chromium: "22.0-23.0%",
        Nickel: "4.5-6.5%",
        Molybdenum: "3.0-3.5%",
        Nitrogen: "0.14-0.20%",
      },
      mechanicalProperties: {
        tensileStrength: "620 MPa min",
        yieldStrength: "450 MPa min",
        elongation: "25% min",
        hardness: "290 HB max",
      },
    },
    {
      grade: "UNS S32750 (Super Duplex 2507)",
      description: "Super duplex grade with superior corrosion resistance in aggressive environments",
      applications: ["Seawater Systems", "Chemical Plants", "Offshore Platforms", "Desalination"],
      chemicalComposition: {
        Carbon: "≤0.03%",
        Chromium: "24.0-26.0%",
        Nickel: "6.0-8.0%",
        Molybdenum: "3.0-5.0%",
        Nitrogen: "0.24-0.32%",
      },
      mechanicalProperties: {
        tensileStrength: "795 MPa min",
        yieldStrength: "550 MPa min",
        elongation: "15% min",
        hardness: "310 HB max",
      },
    },
    {
      grade: "UNS S32760 (Zeron 100)",
      description: "High-performance super duplex with exceptional pitting and crevice corrosion resistance",
      applications: ["Severe Marine Environments", "Chemical Processing", "Oil & Gas", "Pollution Control"],
      chemicalComposition: {
        Carbon: "≤0.03%",
        Chromium: "24.0-26.0%",
        Nickel: "6.0-8.0%",
        Molybdenum: "3.0-4.0%",
        Tungsten: "0.5-1.0%",
        Nitrogen: "0.20-0.30%",
      },
      mechanicalProperties: {
        tensileStrength: "750 MPa min",
        yieldStrength: "550 MPa min",
        elongation: "25% min",
        hardness: "310 HB max",
      },
    },
  ]

  const specifications = [
    "ASTM A790 - Seamless and Welded Ferritic/Austenitic Stainless Steel Pipe",
    "ASTM A789 - Seamless and Welded Ferritic/Austenitic Stainless Steel Tubing",
    "ASME SA790 - Seamless and Welded Ferritic/Austenitic Stainless Steel Pipe",
    "ASME SA789 - Seamless and Welded Ferritic/Austenitic Stainless Steel Tubing",
    "NACE MR0175/ISO 15156 - Sour Service Applications",
    "DIN 17458 - Seamless Circular Tubes of Corrosion Resistant Steels",
    "EN 10216-5 - Seamless Steel Tubes for Pressure Purposes",
  ]

  const corrosionData = [
    { environment: "Seawater (Natural)", s32205: "Excellent", s32750: "Excellent", s32760: "Excellent" },
    { environment: "Chlorinated Seawater", s32205: "Good", s32750: "Excellent", s32760: "Excellent" },
    { environment: "Organic Acids", s32205: "Good", s32750: "Excellent", s32760: "Excellent" },
    { environment: "Caustic Solutions", s32205: "Excellent", s32750: "Excellent", s32760: "Excellent" },
    { environment: "Sulfuric Acid (dilute)", s32205: "Fair", s32750: "Good", s32760: "Excellent" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Duplex & Super Duplex Steel Pipes</h1>
            <p className="text-xl text-blue-100">
              High-strength duplex and super duplex steel pipes offering superior corrosion resistance and mechanical
              properties for demanding offshore, chemical, and marine applications.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Superior Duplex Steel Pipes</h2>
              <p className="text-lg text-gray-700 mb-6">
                Duplex and super duplex stainless steels combine the beneficial aspects of both austenitic and ferritic
                stainless steels. They offer approximately twice the strength of austenitic stainless steels and
                superior corrosion resistance, particularly to stress corrosion cracking, pitting, and crevice
                corrosion.
              </p>
              <p className="text-gray-700 mb-6">
                Our duplex steel pipes are manufactured to ASTM A790/A789 standards and are ideal for applications in
                aggressive environments such as offshore oil platforms, chemical processing plants, and seawater systems
                where both high strength and corrosion resistance are critical.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASTM A790/A789 Certified</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>NACE MR0175 Compliant</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>High Strength & Toughness</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Excellent SCC Resistance</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Duplex steel pipes"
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

                          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                            <h5 className="font-medium text-blue-900 mb-2">Key Benefits:</h5>
                            <div className="space-y-1 text-sm text-blue-700">
                              <div>• Twice the strength of austenitic grades</div>
                              <div>• Excellent stress corrosion cracking resistance</div>
                              <div>• Superior pitting and crevice corrosion resistance</div>
                              <div>• Good weldability and fabricability</div>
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
                          <th className="border border-gray-300 p-3 text-center">S32205</th>
                          <th className="border border-gray-300 p-3 text-center">S32750</th>
                          <th className="border border-gray-300 p-3 text-center">S32760</th>
                        </tr>
                      </thead>
                      <tbody>
                        {corrosionData.map((data, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                            <td className="border border-gray-300 p-3 text-sm">{data.environment}</td>
                            <td className="border border-gray-300 p-3 text-center text-sm">
                              <Badge
                                variant={
                                  data.s32205 === "Excellent"
                                    ? "default"
                                    : data.s32205 === "Good"
                                      ? "secondary"
                                      : "outline"
                                }
                                className="text-xs"
                              >
                                {data.s32205}
                              </Badge>
                            </td>
                            <td className="border border-gray-300 p-3 text-center text-sm">
                              <Badge
                                variant={
                                  data.s32750 === "Excellent"
                                    ? "default"
                                    : data.s32750 === "Good"
                                      ? "secondary"
                                      : "outline"
                                }
                                className="text-xs"
                              >
                                {data.s32750}
                              </Badge>
                            </td>
                            <td className="border border-gray-300 p-3 text-center text-sm">
                              <Badge
                                variant={
                                  data.s32760 === "Excellent"
                                    ? "default"
                                    : data.s32760 === "Good"
                                      ? "secondary"
                                      : "outline"
                                }
                                className="text-xs"
                              >
                                {data.s32760}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">PREN Values</h3>
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">UNS S32205 (Duplex 2205)</h4>
                      <div className="text-sm text-blue-700">PREN = 35 (Good pitting resistance)</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">UNS S32750 (Super Duplex 2507)</h4>
                      <div className="text-sm text-green-700">PREN = 42 (Excellent pitting resistance)</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-900 mb-2">UNS S32760 (Zeron 100)</h4>
                      <div className="text-sm text-purple-700">PREN = 40+ (Superior pitting resistance)</div>
                    </div>
                  </div>
                  <div className="mt-6 text-sm text-gray-600">
                    <p>
                      <strong>PREN Formula:</strong> %Cr + 3.3(%Mo + 0.5%W) + 16%N
                    </p>
                    <p className="mt-2">
                      Higher PREN values indicate better resistance to pitting and crevice corrosion in chloride
                      environments.
                    </p>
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
                      <span>Outside Diameter: 1/2" to 24" (15mm to 610mm)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Wall Thickness: SCH 5S to SCH XXS</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Length: Up to 12 meters (40 feet)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>End Preparation: Plain End, Beveled End</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Surface Finish: Pickled & Passivated</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="applications" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Oil & Gas Industry</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Offshore platforms and risers</div>
                      <div>• Subsea pipelines</div>
                      <div>• Wellhead equipment</div>
                      <div>• Process piping systems</div>
                      <div>• Heat exchangers</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Chemical Processing</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Chlorine production plants</div>
                      <div>• Fertilizer manufacturing</div>
                      <div>• Petrochemical complexes</div>
                      <div>• Acid processing equipment</div>
                      <div>• Reactor vessels</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Marine & Offshore</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Seawater cooling systems</div>
                      <div>• Ballast water systems</div>
                      <div>• Fire fighting systems</div>
                      <div>• Deck machinery</div>
                      <div>• Propeller shafts</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Desalination</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• RO plant piping</div>
                      <div>• Brine handling systems</div>
                      <div>• Heat recovery systems</div>
                      <div>• High pressure pumps</div>
                      <div>• Membrane housings</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Pulp & Paper</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Bleaching equipment</div>
                      <div>• Digester systems</div>
                      <div>• Chemical recovery</div>
                      <div>• Washing systems</div>
                      <div>• Effluent treatment</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Power Generation</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• FGD systems</div>
                      <div>• Cooling water systems</div>
                      <div>• Scrubber systems</div>
                      <div>• Waste heat recovery</div>
                      <div>• Geothermal systems</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Inquiry Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-4">Inquire About Duplex Steel Pipes</h2>
                  <p className="text-gray-600">
                    Get detailed specifications, material certificates, and pricing for our duplex steel pipes
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-blue-600" />
                        <span>+91 9256613380 (Duplex Steel Division)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <span>duplex@dhanvikaglobal.com</span>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h4 className="font-medium mb-3">Download Resources</h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Duplex Steel Pipes Catalog
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Corrosion Resistance Chart
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Technical Specifications
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-3">Why Choose Our Duplex Steel Pipes?</h4>
                    <div className="space-y-2 text-sm text-blue-700">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>NACE MR0175 certified for sour service</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Complete material traceability</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Third-party inspection available</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Custom sizes and specifications</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Fast delivery worldwide</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
