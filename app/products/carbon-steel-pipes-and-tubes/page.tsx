import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download } from "lucide-react"
import Link from "next/link"




export default function CarbonSteelPipesPage() {
  const grades = [
    {
      grade: "ASTM A106 Grade B",
      description: "Most widely used seamless carbon steel pipe for high-temperature service",
      applications: ["Power Plants", "Refineries", "Boiler Applications", "High Temperature Service"],
      chemicalComposition: {
        Carbon: "≤0.30%",
        Manganese: "0.29-1.06%",
        Phosphorus: "≤0.035%",
        Sulfur: "≤0.035%",
        Silicon: "≥0.10%",
      },
      mechanicalProperties: {
        tensileStrength: "415 MPa min",
        yieldStrength: "240 MPa min",
        elongation: "20% min",
        hardness: "187 HB max",
      },
      temperatureRange: "-29°C to 427°C",
    },
    {
      grade: "ASTM A53 Grade B",
      description: "Standard specification for pipe, steel, black and hot-dipped, zinc-coated, welded and seamless",
      applications: ["Water Lines", "Steam Lines", "Air Lines", "General Purpose"],
      chemicalComposition: {
        Carbon: "≤0.30%",
        Manganese: "≤1.20%",
        Phosphorus: "≤0.05%",
        Sulfur: "≤0.045%",
        Copper: "≤0.40%",
      },
      mechanicalProperties: {
        tensileStrength: "415 MPa min",
        yieldStrength: "240 MPa min",
        elongation: "23% min",
        hardness: "187 HB max",
      },
      temperatureRange: "-29°C to 427°C",
    },
    {
      grade: "API 5L Grade B",
      description: "Line pipe for conveying gas, water, and oil in both the oil and natural gas industries",
      applications: ["Oil Pipelines", "Gas Pipelines", "Water Transmission", "Structural Applications"],
      chemicalComposition: {
        Carbon: "≤0.28%",
        Manganese: "≤1.20%",
        Phosphorus: "≤0.030%",
        Sulfur: "≤0.030%",
        Silicon: "≤0.40%",
      },
      mechanicalProperties: {
        tensileStrength: "415 MPa min",
        yieldStrength: "245 MPa min",
        elongation: "22% min",
        hardness: "187 HB max",
      },
      temperatureRange: "-29°C to 427°C",
    },
  ]

  const specifications = [
    "ASTM A106 - Seamless Carbon Steel Pipe for High-Temperature Service",
    "ASTM A53 - Pipe, Steel, Black and Hot-Dipped, Zinc-Coated, Welded and Seamless",
    "API 5L - Line Pipe",
    "ASTM A333 - Seamless and Welded Steel Pipe for Low-Temperature Service",
    "ASTM A135 - Electric-Resistance-Welded Steel Pipe",
    "ASTM A179 - Seamless Cold-Drawn Low-Carbon Steel Heat-Exchanger and Condenser Tubes",
    "ASME SA106 - Seamless Carbon Steel Pipe for High-Temperature Service",
  ]

  const sizeChart = [
    { nps: '1/8"', od: "10.3mm", sch40: "1.73mm", sch80: "2.41mm", schXXS: "3.18mm" },
    { nps: '1/4"', od: "13.7mm", sch40: "2.24mm", sch80: "3.02mm", schXXS: "3.96mm" },
    { nps: '3/8"', od: "17.1mm", sch40: "2.31mm", sch80: "3.20mm", schXXS: "4.01mm" },
    { nps: '1/2"', od: "21.3mm", sch40: "2.77mm", sch80: "3.73mm", schXXS: "4.78mm" },
    { nps: '3/4"', od: "26.7mm", sch40: "2.87mm", sch80: "3.91mm", schXXS: "5.56mm" },
    { nps: '1"', od: "33.4mm", sch40: "3.38mm", sch80: "4.55mm", schXXS: "6.35mm" },
    { nps: '2"', od: "60.3mm", sch40: "3.91mm", sch80: "5.54mm", schXXS: "8.74mm" },
    { nps: '3"', od: "88.9mm", sch40: "5.49mm", sch80: "7.62mm", schXXS: "11.13mm" },
    { nps: '4"', od: "114.3mm", sch40: "6.02mm", sch80: "8.56mm", schXXS: "13.49mm" },
    { nps: '6"', od: "168.3mm", sch40: "7.11mm", sch80: "10.97mm", schXXS: "18.26mm" },
    { nps: '8"', od: "219.1mm", sch40: "8.18mm", sch80: "12.70mm", schXXS: "22.23mm" },
    { nps: '10"', od: "273.0mm", sch40: "9.27mm", sch80: "12.70mm", schXXS: "25.40mm" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Carbon Steel Pipes and Tubes</h1>
            <p className="text-xl text-blue-100">
              High-quality carbon steel pipes and tubes in grades A106, A53, and API 5L for power generation,
              petrochemical, and general engineering applications.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Reliable Carbon Steel Pipes</h2>
              <p className="text-lg text-gray-700 mb-6">
                Carbon steel pipes are the backbone of many industrial applications due to their excellent strength,
                durability, and cost-effectiveness. Our carbon steel pipes are manufactured to ASTM A106, A53, and API
                5L standards, ensuring reliable performance in demanding environments.
              </p>
              <p className="text-gray-700 mb-6">
                Available in seamless and welded construction, our carbon steel pipes offer excellent mechanical
                properties and are suitable for high-temperature and high-pressure applications. All pipes are supplied
                with complete material test certificates and dimensional inspection reports.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASTM A106/A53 Certified</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>API 5L Compliant</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>High Temperature Service</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Cost-Effective Solution</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/pipes-and-tubes/carbon-steel-pipes-tubes.jpg"
                alt="Carbon steel pipes"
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
              <TabsTrigger value="sizes">Sizes & Schedules</TabsTrigger>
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
                            <h4 className="font-medium mb-2">Temperature Range:</h4>
                            <div className="text-lg font-semibold text-blue-600">{grade.temperatureRange}</div>
                          </div>

                          <div className="mt-6 p-4 bg-green-50 rounded-lg">
                            <h5 className="font-medium text-green-900 mb-2">Key Benefits:</h5>
                            <div className="space-y-1 text-sm text-green-700">
                              <div>• Excellent strength and durability</div>
                              <div>• Cost-effective solution</div>
                              <div>• Good weldability and machinability</div>
                              <div>• Wide availability and standardization</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="sizes" className="mt-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-3 text-left">NPS</th>
                      <th className="border border-gray-300 p-3 text-left">Outside Diameter</th>
                      <th className="border border-gray-300 p-3 text-left">SCH 40</th>
                      <th className="border border-gray-300 p-3 text-left">SCH 80</th>
                      <th className="border border-gray-300 p-3 text-left">SCH XXS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sizeChart.map((size, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                        <td className="border border-gray-300 p-3 font-medium">{size.nps}</td>
                        <td className="border border-gray-300 p-3">{size.od}</td>
                        <td className="border border-gray-300 p-3">{size.sch40}</td>
                        <td className="border border-gray-300 p-3">{size.sch80}</td>
                        <td className="border border-gray-300 p-3">{size.schXXS}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6 grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Available Size Range</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      • <strong>Seamless:</strong> 1/8" to 24" (3.17mm to 610mm)
                    </div>
                    <div>
                      • <strong>Welded:</strong> 1/2" to 48" (12.7mm to 1219mm)
                    </div>
                    <div>
                      • <strong>Wall Thickness:</strong> SCH 10 to SCH XXS
                    </div>
                    <div>
                      • <strong>Length:</strong> Up to 12 meters (40 feet)
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3">End Preparations</h3>
                  <div className="space-y-2 text-sm">
                    <div>• Plain End (PE)</div>
                    <div>• Beveled End (BE)</div>
                    <div>• Threaded End (TE)</div>
                    <div>• Grooved End (GE)</div>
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
                  <h3 className="text-xl font-semibold mb-4">Quality Features</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>100% Hydrostatic Testing</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Ultrasonic Testing (UT)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Dimensional Inspection</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Material Test Certificates</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Third Party Inspection</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="applications" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Power Generation</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Boiler tubes and headers</div>
                      <div>• Steam lines and feedwater</div>
                      <div>• Economizer tubes</div>
                      <div>• Superheater tubes</div>
                      <div>• Condenser tubes</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Oil & Gas</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Pipeline systems</div>
                      <div>• Refinery process piping</div>
                      <div>• Heat exchanger tubes</div>
                      <div>• Distillation columns</div>
                      <div>• Storage tank piping</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Construction</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Structural applications</div>
                      <div>• Building frameworks</div>
                      <div>• Water supply systems</div>
                      <div>• HVAC systems</div>
                      <div>• Fire protection systems</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">General Engineering</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Mechanical applications</div>
                      <div>• Pressure vessels</div>
                      <div>• Heat exchangers</div>
                      <div>• Industrial machinery</div>
                      <div>• Automotive components</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Water Treatment</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Water distribution</div>
                      <div>• Sewage systems</div>
                      <div>• Treatment plant piping</div>
                      <div>• Pump stations</div>
                      <div>• Storage systems</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Manufacturing</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Process piping</div>
                      <div>• Compressed air systems</div>
                      <div>• Steam distribution</div>
                      <div>• Cooling systems</div>
                      <div>• Material handling</div>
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
          <h2 className="text-3xl font-bold mb-4">Need Carbon Steel Pipes?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, material certificates, and competitive pricing for our carbon steel
            pipes range.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              <Link href="/contact">
              Request Quote
              </Link>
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
