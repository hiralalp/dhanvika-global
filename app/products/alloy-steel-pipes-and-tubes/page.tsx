import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download, Thermometer } from "lucide-react"
import Link from "next/link"


export default function AlloySteelPipesPage() {
  const grades = [
    {
      grade: "ASTM A335 P11",
      description: "1.25% Chromium, 0.5% Molybdenum alloy steel for moderate temperature service",
      applications: ["Power Plants", "Refineries", "Petrochemical", "Heat Exchangers"],
      chemicalComposition: {
        Carbon: "0.05-0.15%",
        Chromium: "1.00-1.50%",
        Molybdenum: "0.44-0.65%",
        Manganese: "0.30-0.80%",
        Silicon: "0.50-1.00%",
      },
      mechanicalProperties: {
        tensileStrength: "415 MPa min",
        yieldStrength: "205 MPa min",
        elongation: "30% min",
        hardness: "163 HB max",
      },
      temperatureRange: "Up to 593°C",
    },
    {
      grade: "ASTM A335 P22",
      description: "2.25% Chromium, 1% Molybdenum alloy steel for high temperature service",
      applications: ["Superheater Tubes", "Reheater Tubes", "High Temperature Piping", "Pressure Vessels"],
      chemicalComposition: {
        Carbon: "0.05-0.15%",
        Chromium: "1.90-2.60%",
        Molybdenum: "0.87-1.13%",
        Manganese: "0.30-0.80%",
        Silicon: "0.50%",
      },
      mechanicalProperties: {
        tensileStrength: "415 MPa min",
        yieldStrength: "205 MPa min",
        elongation: "30% min",
        hardness: "163 HB max",
      },
      temperatureRange: "Up to 649°C",
    },
    {
      grade: "ASTM A335 P91",
      description: "9% Chromium, 1% Molybdenum modified steel for advanced power plant applications",
      applications: [
        "Ultra Supercritical Boilers",
        "Steam Generators",
        "High Temperature Headers",
        "Turbine Components",
      ],
      chemicalComposition: {
        Carbon: "0.08-0.12%",
        Chromium: "8.00-9.50%",
        Molybdenum: "0.85-1.05%",
        Vanadium: "0.18-0.25%",
        Niobium: "0.06-0.10%",
        Nitrogen: "0.030-0.070%",
      },
      mechanicalProperties: {
        tensileStrength: "585 MPa min",
        yieldStrength: "415 MPa min",
        elongation: "20% min",
        hardness: "250 HB max",
      },
      temperatureRange: "Up to 650°C",
    },
    {
      grade: "ASTM A335 P92",
      description: "9% Chromium steel with improved creep strength for ultra-supercritical applications",
      applications: ["USC Power Plants", "Advanced Steam Generators", "High Pressure Headers", "Superheater Tubes"],
      chemicalComposition: {
        Carbon: "0.07-0.13%",
        Chromium: "8.50-9.50%",
        Molybdenum: "0.30-0.60%",
        Tungsten: "1.50-2.00%",
        Vanadium: "0.15-0.25%",
        Niobium: "0.04-0.09%",
        Boron: "0.001-0.006%",
        Nitrogen: "0.030-0.070%",
      },
      mechanicalProperties: {
        tensileStrength: "620 MPa min",
        yieldStrength: "440 MPa min",
        elongation: "20% min",
        hardness: "265 HB max",
      },
      temperatureRange: "Up to 650°C",
    },
  ]

  const specifications = [
    "ASTM A335 - Seamless Ferritic Alloy-Steel Pipe for High-Temperature Service",
    "ASTM A213 - Seamless Ferritic and Austenitic Alloy-Steel Boiler, Superheater, and Heat-Exchanger Tubes",
    "ASTM A691 - Carbon and Alloy Steel Pipe, Electric-Fusion-Welded for High-Pressure Service",
    "ASME SA335 - Seamless Ferritic Alloy-Steel Pipe for High-Temperature Service",
    "ASME SA213 - Seamless Ferritic and Austenitic Alloy-Steel Boiler, Superheater, and Heat-Exchanger Tubes",
    "DIN 17175 - Seamless Tubes of Heat-Resisting Steels",
    "EN 10216-2 - Seamless Steel Tubes for Pressure Purposes",
  ]

  const temperatureChart = [
    { grade: "P11", maxTemp: "593°C", application: "Moderate Temperature Service" },
    { grade: "P22", maxTemp: "649°C", application: "High Temperature Service" },
    { grade: "P5", maxTemp: "649°C", application: "High Temperature Service" },
    { grade: "P9", maxTemp: "649°C", application: "High Temperature Service" },
    { grade: "P91", maxTemp: "650°C", application: "Ultra Supercritical Service" },
    { grade: "P92", maxTemp: "650°C", application: "Ultra Supercritical Service" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Alloy Steel Pipes and Tubes</h1>
            <p className="text-xl text-blue-100">
              High-performance alloy steel pipes and tubes for elevated temperature and pressure applications in power
              generation, petrochemical, and heavy industry sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">High-Performance Alloy Steel Pipes</h2>
              <p className="text-lg text-gray-700 mb-6">
                Alloy steel pipes are specifically designed for high-temperature and high-pressure applications where
                carbon steel cannot provide adequate performance. These pipes contain alloying elements such as
                chromium, molybdenum, vanadium, and tungsten that enhance their mechanical properties and resistance to
                creep, oxidation, and corrosion.
              </p>
              <p className="text-gray-700 mb-6">
                Our alloy steel pipes are manufactured to ASTM A335 and ASTM A213 standards and are ideal for power
                plants, refineries, petrochemical facilities, and other high-temperature applications. All pipes undergo
                rigorous heat treatment and testing to ensure optimal performance in demanding service conditions.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASTM A335/A213 Certified</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>High Temperature Service</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Creep Resistance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Oxidation Resistance</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/pipes-and-tubes/alloy-steel-p5-pipes.jpg"
                alt="Alloy steel pipes"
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
              <TabsTrigger value="temperature">Temperature Ratings</TabsTrigger>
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
                              <Thermometer className="w-4 h-4 mr-2 text-red-600" />
                              Maximum Service Temperature:
                            </h4>
                            <div className="text-lg font-semibold text-red-600">{grade.temperatureRange}</div>
                          </div>

                          <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                            <h5 className="font-medium text-orange-900 mb-2">Key Benefits:</h5>
                            <div className="space-y-1 text-sm text-orange-700">
                              <div>• Enhanced creep resistance at high temperatures</div>
                              <div>• Superior oxidation and corrosion resistance</div>
                              <div>• Excellent mechanical properties retention</div>
                              <div>• Long-term reliability in demanding service</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="temperature" className="mt-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Temperature Service Ratings</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-3 text-left">Grade</th>
                          <th className="border border-gray-300 p-3 text-left">Max Temperature</th>
                          <th className="border border-gray-300 p-3 text-left">Application</th>
                        </tr>
                      </thead>
                      <tbody>
                        {temperatureChart.map((temp, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                            <td className="border border-gray-300 p-3 font-medium">{temp.grade}</td>
                            <td className="border border-gray-300 p-3 text-red-600 font-semibold">{temp.maxTemp}</td>
                            <td className="border border-gray-300 p-3 text-sm">{temp.application}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Heat Treatment</h3>
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Normalizing & Tempering</h4>
                      <div className="text-sm text-blue-700">
                        Standard heat treatment for P11, P22, and P5 grades to achieve optimal mechanical properties
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Quenching & Tempering</h4>
                      <div className="text-sm text-green-700">
                        Advanced heat treatment for P91 and P92 grades for enhanced creep resistance
                      </div>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-yellow-900 mb-2">Post Weld Heat Treatment</h4>
                      <div className="text-sm text-yellow-700">
                        Required for most alloy steel grades to relieve welding stresses and restore properties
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
                      <span>Outside Diameter: 1/2" to 24" (15mm to 610mm)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Wall Thickness: SCH 40 to SCH XXS</span>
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
                      <span>Surface Finish: Shot Blasted, Pickled</span>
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
                      <div>• Superheater and reheater tubes</div>
                      <div>• Steam headers and piping</div>
                      <div>• Boiler water walls</div>
                      <div>• Economizer tubes</div>
                      <div>• Turbine components</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Petrochemical</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Reformer tubes</div>
                      <div>• Cracking furnace tubes</div>
                      <div>• High temperature piping</div>
                      <div>• Heat exchanger tubes</div>
                      <div>• Reactor components</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Oil Refining</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Catalytic cracking units</div>
                      <div>• Hydroprocessing units</div>
                      <div>• Distillation columns</div>
                      <div>• Coker units</div>
                      <div>• Visbreaker units</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Chemical Processing</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• High temperature reactors</div>
                      <div>• Steam reforming units</div>
                      <div>• Ammonia synthesis</div>
                      <div>• Methanol production</div>
                      <div>• Hydrogen plants</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Steel Industry</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Blast furnace equipment</div>
                      <div>• Coke oven batteries</div>
                      <div>• Hot rolling mills</div>
                      <div>• Heat treatment furnaces</div>
                      <div>• Annealing furnaces</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3">Cement Industry</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Rotary kiln components</div>
                      <div>• Preheater systems</div>
                      <div>• Calciner equipment</div>
                      <div>• Cooler systems</div>
                      <div>• Waste heat recovery</div>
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
          <h2 className="text-3xl font-bold mb-4">Need Alloy Steel Pipes?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, heat treatment certificates, and pricing for our alloy steel pipes
            range.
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
