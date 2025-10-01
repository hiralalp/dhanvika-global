"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Calculator, Download, Info } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Image from "next/image"

interface CalculatorState {
  metalType: string
  shape: string
  dimensions: { [key: string]: string }
  weight: number
  volume: number
}

export default function MetalCalculatorPage() {
  const [calculator, setCalculator] = useState<CalculatorState>({
    metalType: "",
    shape: "",
    dimensions: {},
    weight: 0,
    volume: 0,
  })

  const metalTypes = [
    { value: "ss300", label: "Stainless Steel 300 Series", density: 7.9 },
    { value: "ss400", label: "Stainless Steel 400 Series", density: 7.7 },
  ]

  const shapes = [
    { value: "pipe", label: "Pipe/Tube", fields: ["outerDiameter", "wallThickness", "length"], imageSrc: "/placeholder.svg" },
    { value: "plate", label: "Plate/Sheet", fields: ["length", "width", "thickness"], imageSrc: "/placeholder.svg" },
    { value: "roundBar", label: "Round Bar", fields: ["diameter", "length"], imageSrc: "/placeholder.svg" },
    { value: "squareBar", label: "Square Bar", fields: ["sideLength", "length"], imageSrc: "/placeholder.svg" },
    { value: "rectangularBar", label: "Rectangular Bar", fields: ["width", "height", "length"], imageSrc: "/placeholder.svg" },
    { value: "hexBar", label: "Hexagonal Bar", fields: ["acrossFlats", "length"], imageSrc: "/placeholder.svg" },
    { value: "angle", label: "Angle", fields: ["legA", "legB", "thickness", "length"], imageSrc: "/placeholder.svg" },
    { value: "channel", label: "Channel", fields: ["height", "width", "webThickness", "flangeThickness", "length"], imageSrc: "/placeholder.svg" },
    { value: "beam", label: "I-Beam", fields: ["height", "width", "webThickness", "flangeThickness", "length"], imageSrc: "/placeholder.svg" },
  ]

  const fieldLabels: { [key: string]: string } = {
    outerDiameter: "Outer Diameter (mm)",
    wallThickness: "Wall Thickness (mm)",
    length: "Length (mm)",
    width: "Width (mm)",
    thickness: "Thickness (mm)",
    diameter: "Diameter (mm)",
    sideLength: "Side Length (mm)",
    height: "Height (mm)",
    acrossFlats: "Across Flats (mm)",
    legA: "Leg A (mm)",
    legB: "Leg B (mm)",
    webThickness: "Web Thickness (mm)",
    flangeThickness: "Flange Thickness (mm)",
  }

  const getDensity = (metalType: string): number => {
    const metal = metalTypes.find((m) => m.value === metalType)
    return metal ? metal.density : 7.9
  }

  const calculateVolume = (): number => {
    const dims = calculator.dimensions
    const shape = calculator.shape

    switch (shape) {
      case "pipe":
        if (dims.outerDiameter && dims.wallThickness && dims.length) {
          const od = Number.parseFloat(dims.outerDiameter)
          const wt = Number.parseFloat(dims.wallThickness)
          const length = Number.parseFloat(dims.length)
          const id = od - 2 * wt
          return (Math.PI * (od * od - id * id) * length) / (4 * 1000000) // cm³
        }
        break

      case "plate":
        if (dims.length && dims.width && dims.thickness) {
          const length = Number.parseFloat(dims.length)
          const width = Number.parseFloat(dims.width)
          const thickness = Number.parseFloat(dims.thickness)
          return (length * width * thickness) / 1000 // cm³
        }
        break

      case "roundBar":
        if (dims.diameter && dims.length) {
          const diameter = Number.parseFloat(dims.diameter)
          const length = Number.parseFloat(dims.length)
          return (Math.PI * diameter * diameter * length) / (4 * 1000) // cm³
        }
        break

      case "squareBar":
        if (dims.sideLength && dims.length) {
          const side = Number.parseFloat(dims.sideLength)
          const length = Number.parseFloat(dims.length)
          return (side * side * length) / 1000 // cm³
        }
        break

      case "rectangularBar":
        if (dims.width && dims.height && dims.length) {
          const width = Number.parseFloat(dims.width)
          const height = Number.parseFloat(dims.height)
          const length = Number.parseFloat(dims.length)
          return (width * height * length) / 1000 // cm³
        }
        break

      case "hexBar":
        if (dims.acrossFlats && dims.length) {
          const af = Number.parseFloat(dims.acrossFlats)
          const length = Number.parseFloat(dims.length)
          const area = (3 * Math.sqrt(3) * af * af) / 8 // Hexagon area
          return (area * length) / 1000 // cm³
        }
        break

      case "angle":
        if (dims.legA && dims.legB && dims.thickness && dims.length) {
          const legA = Number.parseFloat(dims.legA)
          const legB = Number.parseFloat(dims.legB)
          const thickness = Number.parseFloat(dims.thickness)
          const length = Number.parseFloat(dims.length)
          const area = (legA + legB - thickness) * thickness
          return (area * length) / 1000 // cm³
        }
        break

      case "channel":
        if (dims.height && dims.width && dims.webThickness && dims.flangeThickness && dims.length) {
          const height = Number.parseFloat(dims.height)
          const width = Number.parseFloat(dims.width)
          const webThickness = Number.parseFloat(dims.webThickness)
          const flangeThickness = Number.parseFloat(dims.flangeThickness)
          const length = Number.parseFloat(dims.length)
          const area = height * webThickness + 2 * width * flangeThickness - 2 * webThickness * flangeThickness
          return (area * length) / 1000 // cm³
        }
        break

      case "beam":
        if (dims.height && dims.width && dims.webThickness && dims.flangeThickness && dims.length) {
          const height = Number.parseFloat(dims.height)
          const width = Number.parseFloat(dims.width)
          const webThickness = Number.parseFloat(dims.webThickness)
          const flangeThickness = Number.parseFloat(dims.flangeThickness)
          const length = Number.parseFloat(dims.length)
          const area = 2 * width * flangeThickness + (height - 2 * flangeThickness) * webThickness
          return (area * length) / 1000 // cm³
        }
        break
    }
    return 0
  }

  const calculateWeight = () => {
    const volume = calculateVolume()
    const density = getDensity(calculator.metalType)
    const weight = (volume * density) / 1000 // kg

    setCalculator((prev) => ({
      ...prev,
      volume: volume,
      weight: weight,
    }))
  }

  const resetCalculator = () => {
    setCalculator({
      metalType: "",
      shape: "",
      dimensions: {},
      weight: 0,
      volume: 0,
    })
  }

  const updateDimension = (field: string, value: string) => {
    setCalculator((prev) => ({
      ...prev,
      dimensions: {
        ...prev.dimensions,
        [field]: value,
      },
    }))
  }

  const getSelectedShape = () => {
    return shapes.find((s) => s.value === calculator.shape)
  }

  const canCalculate = () => {
    const selectedShape = getSelectedShape()
    if (!calculator.metalType || !selectedShape) return false

    return selectedShape.fields.every(
      (field) => calculator.dimensions[field] && Number.parseFloat(calculator.dimensions[field]) > 0,
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Metal Weight Calculator</h1>
            <p className="text-xl text-blue-100">
              Calculate the weight of stainless steel products with precision. Select your material and shape to get
              accurate weight calculations for your projects.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Calculator className="w-8 h-8 mr-3" />
                  Stainless Steel Weight Calculator
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Input Section */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Metal Type Selection */}
                    <div>
                      <Label className="text-base font-semibold mb-3 block">Step 1: Select Metal Type</Label>
                      <Select
                        value={calculator.metalType}
                        onValueChange={(value) =>
                          setCalculator((prev) => ({
                            ...prev,
                            metalType: value,
                            shape: "",
                            dimensions: {},
                            weight: 0,
                            volume: 0,
                          }))
                        }
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Choose stainless steel series" />
                        </SelectTrigger>
                        <SelectContent>
                          {metalTypes.map((metal) => (
                            <SelectItem key={metal.value} value={metal.value}>
                              {metal.label} (Density: {metal.density} g/cm³)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Shape Selection */}
                    {calculator.metalType && (
                      <div>
                        <Label className="text-base font-semibold mb-3 block">Step 2: Select Shape</Label>
                        <Select
                          value={calculator.shape}
                          onValueChange={(value) =>
                            setCalculator((prev) => ({ ...prev, shape: value, dimensions: {}, weight: 0, volume: 0 }))
                          }
                        >
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Choose product shape" />
                          </SelectTrigger>
                          <SelectContent>
                            {shapes.map((shape) => (
                              <SelectItem key={shape.value} value={shape.value}>
                                <div className="flex items-center gap-2">
                                  <Image
                                    src={shape.imageSrc}
                                    alt={`${shape.label} icon`}
                                    width={24}
                                    height={24}
                                    className="flex-shrink-0"
                                  />
                                  <span>{shape.label}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* Dimension Inputs */}
                    {calculator.shape && (
                      <div>
                        <Label className="text-base font-semibold mb-3 block">Step 3: Enter Dimensions</Label>
                        <div className="grid md:grid-cols-2 gap-4">
                          {getSelectedShape()?.fields.map((field) => (
                            <div key={field}>
                              <Label className="text-sm font-medium mb-2 block">{fieldLabels[field]}</Label>
                              <Input
                                type="number"
                                step="0.01"
                                min="0"
                                value={calculator.dimensions[field] || ""}
                                onChange={(e) => updateDimension(field, e.target.value)}
                                placeholder="Enter value"
                                className="h-10"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Calculate Button */}
                    {calculator.shape && (
                      <div className="flex gap-4">
                        <Button onClick={calculateWeight} disabled={!canCalculate()} className="flex-1 h-12">
                          <Calculator className="w-5 h-5 mr-2" />
                          Calculate Weight
                        </Button>
                        <Button variant="outline" onClick={resetCalculator} className="h-12">
                          Reset
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Results Section */}
                  <div className="space-y-6">
                    <Card className="bg-gray-50">
                      <CardHeader>
                        <CardTitle className="text-lg">Calculation Results</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {calculator.weight > 0 ? (
                          <div className="space-y-4">
                            <div className="text-center">
                              <div className="text-3xl font-bold text-blue-600 mb-1">
                                {calculator.weight.toFixed(3)} kg
                              </div>
                              <div className="text-sm text-gray-600">Total Weight</div>
                            </div>

                            <div className="border-t pt-4 space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Volume:</span>
                                <span>{calculator.volume.toFixed(2)} cm³</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Material:</span>
                                <span>{metalTypes.find((m) => m.value === calculator.metalType)?.label}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Shape:</span>
                                <span>{shapes.find((s) => s.value === calculator.shape)?.label}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Density:</span>
                                <span>{getDensity(calculator.metalType)} g/cm³</span>
                              </div>
                            </div>

                            <Button variant="outline" className="w-full mt-4">
                              <Download className="w-4 h-4 mr-2" />
                              Download Report
                            </Button>
                          </div>
                        ) : (
                          <div className="text-center text-gray-500 py-8">
                            <Calculator className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p className="text-sm">Complete the form to see weight calculation</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Material Info */}
                    {calculator.metalType && (
                      <Alert>
                        <Info className="h-4 w-4" />
                        <AlertDescription className="text-sm">
                          {calculator.metalType === "ss300" ? (
                            <>
                              <strong>300 Series:</strong> Austenitic stainless steels with excellent corrosion
                              resistance and formability. Common grades include 304, 316, 321.
                            </>
                          ) : (
                            <>
                              <strong>400 Series:</strong> Ferritic and martensitic stainless steels with magnetic
                              properties and good strength. Common grades include 410, 416, 430.
                            </>
                          )}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Calculator Features</h2>
            <p className="text-lg text-gray-600">Professional-grade calculations for accurate project planning</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-6">
                <Calculator className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Precise Calculations</h3>
                <p className="text-gray-600 text-sm">
                  Industry-standard formulas ensure accurate weight calculations for all stainless steel shapes and
                  sizes.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Info className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Multiple Shapes</h3>
                <p className="text-gray-600 text-sm">
                  Support for pipes, plates, bars, angles, channels, and I-beams with specific dimension inputs.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Download className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Export Results</h3>
                <p className="text-gray-600 text-sm">
                  Download calculation reports for documentation and project planning purposes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
} 