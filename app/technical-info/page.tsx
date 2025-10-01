"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Download, FileText, Ruler } from "lucide-react"

export default function TechnicalInfoPage() {
  const [calculator, setCalculator] = useState({
    productType: "",
    material: "",
    outerDiameter: "",
    innerDiameter: "",
    wallThickness: "",
    length: "",
    width: "",
    thickness: "",
    weight: "",
  })

  const calculateWeight = () => {
    // Simplified weight calculation logic
    let weight = 0
    const density = getDensity(calculator.material)

    if (
      calculator.productType === "pipe" &&
      calculator.outerDiameter &&
      calculator.wallThickness &&
      calculator.length
    ) {
      const od = Number.parseFloat(calculator.outerDiameter)
      const wt = Number.parseFloat(calculator.wallThickness)
      const length = Number.parseFloat(calculator.length)
      // Formula: (OD - WT) × WT × 0.0246615 × Length × Density factor
      weight = (od - wt) * wt * 0.0246615 * length * density
    } else if (calculator.productType === "plate" && calculator.length && calculator.width && calculator.thickness) {
      const length = Number.parseFloat(calculator.length)
      const width = Number.parseFloat(calculator.width)
      const thickness = Number.parseFloat(calculator.thickness)
      // Formula: Length × Width × Thickness × Density
      weight = (length * width * thickness * density) / 1000000 // Convert to kg
    }

    setCalculator({ ...calculator, weight: weight.toFixed(2) })
  }

  const getDensity = (material: string) => {
    const densities: { [key: string]: number } = {
      "stainless-steel": 7.9,
      "carbon-steel": 7.85,
      "alloy-steel": 7.85,
      "duplex-steel": 7.8,
      titanium: 4.5,
      inconel: 8.4,
      hastelloy: 8.9,
      monel: 8.8,
    }
    return densities[material] || 7.85
  }

  const pipeDimensions = [
    { nps: '1/8"', od: "10.3mm", sch5s: "1.24mm", sch10s: "1.73mm", sch40s: "1.73mm", sch80s: "2.41mm" },
    { nps: '1/4"', od: "13.7mm", sch5s: "1.65mm", sch10s: "2.24mm", sch40s: "2.24mm", sch80s: "3.02mm" },
    { nps: '3/8"', od: "17.1mm", sch5s: "1.65mm", sch10s: "2.31mm", sch40s: "2.31mm", sch80s: "3.20mm" },
    { nps: '1/2"', od: "21.3mm", sch5s: "1.65mm", sch10s: "2.77mm", sch40s: "2.77mm", sch80s: "3.73mm" },
    { nps: '3/4"', od: "26.7mm", sch5s: "1.65mm", sch10s: "2.87mm", sch40s: "2.87mm", sch80s: "3.91mm" },
    { nps: '1"', od: "33.4mm", sch5s: "1.65mm", sch10s: "3.38mm", sch40s: "3.38mm", sch80s: "4.55mm" },
    { nps: '1-1/4"', od: "42.2mm", sch5s: "1.65mm", sch10s: "3.56mm", sch40s: "3.56mm", sch80s: "4.85mm" },
    { nps: '1-1/2"', od: "48.3mm", sch5s: "1.65mm", sch10s: "3.68mm", sch40s: "3.68mm", sch80s: "5.08mm" },
    { nps: '2"', od: "60.3mm", sch5s: "1.65mm", sch10s: "3.91mm", sch40s: "3.91mm", sch80s: "5.54mm" },
    { nps: '2-1/2"', od: "73.0mm", sch5s: "2.11mm", sch10s: "5.16mm", sch40s: "5.16mm", sch80s: "7.01mm" },
    { nps: '3"', od: "88.9mm", sch5s: "2.11mm", sch10s: "5.49mm", sch40s: "5.49mm", sch80s: "7.62mm" },
    { nps: '4"', od: "114.3mm", sch5s: "2.11mm", sch10s: "6.02mm", sch40s: "6.02mm", sch80s: "8.56mm" },
    { nps: '6"', od: "168.3mm", sch5s: "2.77mm", sch10s: "7.11mm", sch40s: "7.11mm", sch80s: "10.97mm" },
    { nps: '8"', od: "219.1mm", sch5s: "2.77mm", sch10s: "8.18mm", sch40s: "8.18mm", sch80s: "12.70mm" },
    { nps: '10"', od: "273.0mm", sch5s: "3.40mm", sch10s: "9.27mm", sch40s: "9.27mm", sch80s: "12.70mm" },
    { nps: '12"', od: "323.9mm", sch5s: "3.96mm", sch10s: "10.31mm", sch40s: "10.31mm", sch80s: "14.27mm" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Technical Information</h1>
            <p className="text-xl text-blue-100">
              Comprehensive technical resources including pipe dimensions, weight calculators, and reference charts for
              engineering professionals.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Tools */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="calculator" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="calculator">Weight Calculator</TabsTrigger>
              <TabsTrigger value="dimensions">Pipe Dimensions</TabsTrigger>
              <TabsTrigger value="charts">Reference Charts</TabsTrigger>
            </TabsList>

            <TabsContent value="calculator" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calculator className="w-6 h-6 mr-2" />
                    Weight Calculator
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Product Type</label>
                        <Select
                          value={calculator.productType}
                          onValueChange={(value) => setCalculator({ ...calculator, productType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select product type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pipe">Pipe/Tube</SelectItem>
                            <SelectItem value="plate">Plate/Sheet</SelectItem>
                            <SelectItem value="bar">Round Bar</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Material</label>
                        <Select
                          value={calculator.material}
                          onValueChange={(value) => setCalculator({ ...calculator, material: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select material" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="stainless-steel">Stainless Steel (7.9 g/cm³)</SelectItem>
                            <SelectItem value="carbon-steel">Carbon Steel (7.85 g/cm³)</SelectItem>
                            <SelectItem value="alloy-steel">Alloy Steel (7.85 g/cm³)</SelectItem>
                            <SelectItem value="duplex-steel">Duplex Steel (7.8 g/cm³)</SelectItem>
                            <SelectItem value="titanium">Titanium (4.5 g/cm³)</SelectItem>
                            <SelectItem value="inconel">Inconel (8.4 g/cm³)</SelectItem>
                            <SelectItem value="hastelloy">Hastelloy (8.9 g/cm³)</SelectItem>
                            <SelectItem value="monel">Monel (8.8 g/cm³)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {calculator.productType === "pipe" && (
                        <>
                          <div>
                            <label className="block text-sm font-medium mb-2">Outer Diameter (mm)</label>
                            <Input
                              type="number"
                              value={calculator.outerDiameter}
                              onChange={(e) => setCalculator({ ...calculator, outerDiameter: e.target.value })}
                              placeholder="Enter outer diameter"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Wall Thickness (mm)</label>
                            <Input
                              type="number"
                              value={calculator.wallThickness}
                              onChange={(e) => setCalculator({ ...calculator, wallThickness: e.target.value })}
                              placeholder="Enter wall thickness"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Length (mm)</label>
                            <Input
                              type="number"
                              value={calculator.length}
                              onChange={(e) => setCalculator({ ...calculator, length: e.target.value })}
                              placeholder="Enter length"
                            />
                          </div>
                        </>
                      )}

                      {calculator.productType === "plate" && (
                        <>
                          <div>
                            <label className="block text-sm font-medium mb-2">Length (mm)</label>
                            <Input
                              type="number"
                              value={calculator.length}
                              onChange={(e) => setCalculator({ ...calculator, length: e.target.value })}
                              placeholder="Enter length"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Width (mm)</label>
                            <Input
                              type="number"
                              value={calculator.width}
                              onChange={(e) => setCalculator({ ...calculator, width: e.target.value })}
                              placeholder="Enter width"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Thickness (mm)</label>
                            <Input
                              type="number"
                              value={calculator.thickness}
                              onChange={(e) => setCalculator({ ...calculator, thickness: e.target.value })}
                              placeholder="Enter thickness"
                            />
                          </div>
                        </>
                      )}

                      <Button onClick={calculateWeight} className="w-full">
                        Calculate Weight
                      </Button>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h3 className="text-lg font-semibold mb-4">Calculation Result</h3>
                      {calculator.weight ? (
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600 mb-2">{calculator.weight} kg</div>
                          <div className="text-sm text-gray-600">Approximate Weight</div>
                        </div>
                      ) : (
                        <div className="text-center text-gray-500">
                          <Calculator className="w-12 h-12 mx-auto mb-2 opacity-50" />
                          <p>Enter dimensions and click calculate to see the weight</p>
                        </div>
                      )}

                      <div className="mt-6 text-xs text-gray-500">
                        <p>
                          <strong>Note:</strong> This calculator provides approximate weights based on theoretical
                          density values. Actual weights may vary due to manufacturing tolerances and material
                          variations.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="dimensions" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Ruler className="w-6 h-6 mr-2" />
                    Pipe Dimensions Chart
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-3 text-left">NPS</th>
                          <th className="border border-gray-300 p-3 text-left">Outside Diameter</th>
                          <th className="border border-gray-300 p-3 text-left">SCH 5S</th>
                          <th className="border border-gray-300 p-3 text-left">SCH 10S</th>
                          <th className="border border-gray-300 p-3 text-left">SCH 40S</th>
                          <th className="border border-gray-300 p-3 text-left">SCH 80S</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pipeDimensions.map((pipe, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                            <td className="border border-gray-300 p-3 font-medium">{pipe.nps}</td>
                            <td className="border border-gray-300 p-3">{pipe.od}</td>
                            <td className="border border-gray-300 p-3">{pipe.sch5s}</td>
                            <td className="border border-gray-300 p-3">{pipe.sch10s}</td>
                            <td className="border border-gray-300 p-3">{pipe.sch40s}</td>
                            <td className="border border-gray-300 p-3">{pipe.sch80s}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-6 text-sm text-gray-600">
                    <p>
                      <strong>NPS:</strong> Nominal Pipe Size
                    </p>
                    <p>
                      <strong>SCH:</strong> Schedule (Wall Thickness)
                    </p>
                    <p>
                      <strong>Note:</strong> Dimensions are based on ASME B36.19M standard for stainless steel pipes.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="charts" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Material Density Chart</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { material: "Stainless Steel 304/316", density: "7.9 g/cm³" },
                        { material: "Carbon Steel", density: "7.85 g/cm³" },
                        { material: "Alloy Steel", density: "7.85 g/cm³" },
                        { material: "Duplex Steel", density: "7.8 g/cm³" },
                        { material: "Titanium", density: "4.5 g/cm³" },
                        { material: "Inconel", density: "8.4 g/cm³" },
                        { material: "Hastelloy", density: "8.9 g/cm³" },
                        { material: "Monel", density: "8.8 g/cm³" },
                      ].map((item, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200">
                          <span className="font-medium">{item.material}</span>
                          <span className="text-blue-600">{item.density}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Temperature Conversion</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-center font-semibold border-b pb-2">
                        <div>Celsius (°C)</div>
                        <div>Fahrenheit (°F)</div>
                        <div>Kelvin (K)</div>
                      </div>
                      {[
                        { c: "0", f: "32", k: "273" },
                        { c: "100", f: "212", k: "373" },
                        { c: "200", f: "392", k: "473" },
                        { c: "300", f: "572", k: "573" },
                        { c: "400", f: "752", k: "673" },
                        { c: "500", f: "932", k: "773" },
                        { c: "600", f: "1112", k: "873" },
                        { c: "700", f: "1292", k: "973" },
                      ].map((temp, index) => (
                        <div key={index} className="grid grid-cols-3 gap-4 text-center py-1">
                          <div>{temp.c}</div>
                          <div>{temp.f}</div>
                          <div>{temp.k}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Pressure Conversion</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { unit: "1 Bar", conversions: ["14.5 PSI", "0.1 MPa", "100 kPa"] },
                        { unit: "1 PSI", conversions: ["0.069 Bar", "6.895 kPa", "0.007 MPa"] },
                        { unit: "1 MPa", conversions: ["10 Bar", "145 PSI", "1000 kPa"] },
                        { unit: "1 kPa", conversions: ["0.01 Bar", "0.145 PSI", "0.001 MPa"] },
                      ].map((item, index) => (
                        <div key={index} className="border-b border-gray-200 pb-2">
                          <div className="font-medium text-blue-600">{item.unit} =</div>
                          <div className="text-sm text-gray-600 ml-4">{item.conversions.join(" • ")}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Length Conversion</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { unit: "1 Inch", conversions: ["25.4 mm", "2.54 cm", "0.0254 m"] },
                        { unit: "1 Foot", conversions: ["304.8 mm", "30.48 cm", "0.3048 m"] },
                        { unit: "1 Meter", conversions: ["1000 mm", "100 cm", "39.37 inches"] },
                        { unit: "1 mm", conversions: ["0.1 cm", "0.001 m", "0.0394 inches"] },
                      ].map((item, index) => (
                        <div key={index} className="border-b border-gray-200 pb-2">
                          <div className="font-medium text-blue-600">{item.unit} =</div>
                          <div className="text-sm text-gray-600 ml-4">{item.conversions.join(" • ")}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Download Resources */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Download Technical Resources</h2>
            <p className="text-lg text-gray-600">
              Access comprehensive technical documentation and reference materials
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Pipe Dimension Charts</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Complete dimensional charts for all pipe sizes and schedules
                </p>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Calculator className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Weight Calculator Excel</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Excel spreadsheet for calculating weights of various products
                </p>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download Excel
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Ruler className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Conversion Tables</h3>
                <p className="text-gray-600 text-sm mb-4">Comprehensive unit conversion tables and reference charts</p>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
