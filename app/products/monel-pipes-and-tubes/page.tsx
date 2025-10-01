import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, FileText } from "lucide-react"
import Link from "next/link"

export default function MonelPipesAndTubesPage() {
  const grades = [
    {
      grade: "Monel 400",
      uns: "N04400",
      composition: "67Ni-30Cu",
      applications: ["Marine", "Chemical Processing", "Oil Refining"],
      temperature: "Up to 480°C",
    },
    {
      grade: "Monel K-500",
      uns: "N05500",
      composition: "66Ni-29Cu-3Al-0.6Ti",
      applications: ["Pump Shafts", "Valve Stems", "Springs"],
      temperature: "Up to 480°C",
    },
    {
      grade: "Monel R-405",
      uns: "N04405",
      composition: "67Ni-30Cu-0.05S",
      applications: ["Automatic Screw Machines", "Fasteners"],
      temperature: "Up to 480°C",
    },
  ]

  const specifications = [
    { standard: "ASTM B165", description: "Nickel-Copper Alloy (UNS N04400) Seamless Pipe and Tube" },
    { standard: "ASTM B725", description: "Welded Nickel (UNS N02200/N02201) and Nickel-Copper Alloy Pipe" },
    { standard: "ASME SB165", description: "ASME Specification for Nickel-Copper Alloy Seamless Pipe and Tube" },
    { standard: "NACE MR0175", description: "Materials for use in H2S-containing Environments" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-2 mb-4">
              <Badge variant="secondary">Monel Alloy</Badge>
              <Badge variant="secondary">Nickel-Copper</Badge>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Monel Pipes and Tubes</h1>
            <p className="text-xl text-blue-100 mb-8">
              High-performance Monel pipes and tubes offering exceptional corrosion resistance in marine and chemical
              environments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <FileText className="w-5 h-5 mr-2" />
                <Link href="/contact">Request Quote</Link>                
              </Button>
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
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="grades">Grades</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="applications">Applications</TabsTrigger>
              <TabsTrigger value="sizes">Sizes</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Monel Pipes and Tubes</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      Monel is a group of nickel-copper alloys known for their excellent corrosion resistance,
                      particularly in marine environments and reducing conditions. These alloys maintain their strength
                      at elevated temperatures.
                    </p>
                    <p>
                      Monel pipes and tubes are widely used in applications where resistance to seawater, hydrofluoric
                      acid, and other corrosive media is required. The alloy's unique properties make it ideal for
                      marine hardware, chemical processing equipment, and oil refining applications.
                    </p>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Excellent resistance to seawater corrosion</li>
                      <li>• High strength and toughness</li>
                      <li>• Good resistance to hydrofluoric acid</li>
                      <li>• Non-magnetic properties</li>
                      <li>• Excellent fabricability</li>
                      <li>• Resistance to stress corrosion cracking</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <Image
                    src="/pipes-and-tubes/monel-400-k500-Pipes.jpg"
                    alt="Monel Pipes"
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
                      <div className="grid lg:grid-cols-5 gap-4">
                        <div>
                          <h3 className="font-semibold text-lg text-blue-900">{grade.grade}</h3>
                          <p className="text-sm text-gray-600">UNS: {grade.uns}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Composition</p>
                          <p className="text-sm text-gray-600">{grade.composition}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Temperature Range</p>
                          <p className="text-sm text-gray-600">{grade.temperature}</p>
                        </div>
                        <div className="lg:col-span-2">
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
                    industry: "Marine",
                    applications: ["Propeller shafts", "Pump shafts", "Seawater piping", "Marine hardware"],
                  },
                  {
                    industry: "Chemical Processing",
                    applications: ["HF alkylation units", "Process vessels", "Heat exchangers", "Valves"],
                  },
                  {
                    industry: "Oil & Gas",
                    applications: ["Crude oil stills", "Process piping", "Heat exchangers", "Desalting equipment"],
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
                        <strong>Outside Diameter:</strong> 1/8" to 8" (6mm to 219mm)
                      </p>
                      <p>
                        <strong>Wall Thickness:</strong> 0.035" to 1" (0.89mm to 25.4mm)
                      </p>
                      <p>
                        <strong>Length:</strong> Up to 6 meters
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Welded Pipes</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Outside Diameter:</strong> 1/2" to 24" (15mm to 610mm)
                      </p>
                      <p>
                        <strong>Wall Thickness:</strong> SCH 5S to SCH 80S
                      </p>
                      <p>
                        <strong>Length:</strong> Up to 12 meters
                      </p>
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
          <h2 className="text-3xl font-bold mb-4">Need Monel Pipes?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for competitive pricing and technical support on Monel pipes and tubes.
          </p>
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            <Link href="/contact">Get Quote Now</Link>
            
          </Button>
        </div>
      </section>
    </div>
  )
}
