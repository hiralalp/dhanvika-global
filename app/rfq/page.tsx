"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Minus, Upload, FileText, Clock, CheckCircle } from "lucide-react"

export default function RFQPage() {
  const [products, setProducts] = useState([
    {
      id: 1,
      category: "",
      material: "",
      specification: "",
      size: "",
      quantity: "",
      unit: "",
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    urgency: "",
    additionalRequirements: "",
  })

  const addProduct = () => {
    setProducts([
      ...products,
      {
        id: products.length + 1,
        category: "",
        material: "",
        specification: "",
        size: "",
        quantity: "",
        unit: "",
      },
    ])
  }

  const removeProduct = (id: number) => {
    if (products.length > 1) {
      setProducts(products.filter((product) => product.id !== id))
    }
  }

  const updateProduct = (id: number, field: string, value: string) => {
    setProducts(products.map((product) => (product.id === id ? { ...product, [field]: value } : product)))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("RFQ submitted:", { formData, products })
    alert("Thank you for your RFQ. We will respond within 1-2 business days with a detailed quotation.")
  }

  const productCategories = [
    "Pipes and Tubes",
    "Pipe Fittings",
    "Flanges",
    "Sheets and Plates",
    "Round Bars & Rods",
    "Fasteners",
    "Forged Fittings",
    "Wire Mesh",
    "Valves",
    "Gaskets",
  ]

  const materials = [
    "Stainless Steel",
    "Duplex / Super Duplex Steel",
    "Carbon Steel",
    "Alloy Steel",
    "Nickel Alloy",
    "Monel",
    "Hastelloy",
    "Inconel",
    "Incoloy",
    "Titanium",
  ]

  const units = ["Pieces", "Meters", "Feet", "Kilograms", "Tons", "Sets"]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Request for Quotation</h1>
            <p className="text-xl text-blue-100">
              Get detailed pricing and specifications for your steel product requirements. Our team will provide a
              comprehensive quotation within 1-2 business days.
            </p>
          </div>
        </div>
      </section>

      {/* RFQ Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How Our RFQ Process Works</h2>
            <p className="text-lg text-gray-600">Simple steps to get your quotation</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">1. Submit RFQ</h3>
              <p className="text-gray-600 text-sm">Fill out the detailed form with your requirements</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">2. Review & Analysis</h3>
              <p className="text-gray-600 text-sm">Our team reviews and analyzes your requirements</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">3. Quotation Prepared</h3>
              <p className="text-gray-600 text-sm">Detailed quotation with specifications and pricing</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">4. Response Sent</h3>
              <p className="text-gray-600 text-sm">Receive comprehensive quotation within 1-2 days</p>
            </div>
          </div>
        </div>
      </section>

      {/* RFQ Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <form onSubmit={handleSubmit} className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Contact Information */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name *</label>
                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Company *</label>
                      <Input
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email *</label>
                      <Input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1-XXX-XXX-XXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Country *</label>
                      <Input
                        required
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        placeholder="Country/Region"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Urgency</label>
                      <Select
                        value={formData.urgency}
                        onValueChange={(value) => setFormData({ ...formData, urgency: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select urgency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard (2-4 weeks)</SelectItem>
                          <SelectItem value="urgent">Urgent (1-2 weeks)</SelectItem>
                          <SelectItem value="emergency">Emergency (ASAP)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Product Requirements */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Product Requirements</CardTitle>
                      <Button type="button" onClick={addProduct} size="sm" className="bg-green-600 hover:bg-green-700">
                        <Plus className="w-4 h-4 mr-1" />
                        Add Product
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {products.map((product, index) => (
                        <div key={product.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <Badge variant="outline">Product #{index + 1}</Badge>
                            {products.length > 1 && (
                              <Button
                                type="button"
                                onClick={() => removeProduct(product.id)}
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700"
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                            )}
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-2">Product Category *</label>
                              <Select
                                value={product.category}
                                onValueChange={(value) => updateProduct(product.id, "category", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  {productCategories.map((category) => (
                                    <SelectItem key={category} value={category}>
                                      {category}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <label className="block text-sm font-medium mb-2">Material *</label>
                              <Select
                                value={product.material}
                                onValueChange={(value) => updateProduct(product.id, "material", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select material" />
                                </SelectTrigger>
                                <SelectContent>
                                  {materials.map((material) => (
                                    <SelectItem key={material} value={material}>
                                      {material}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <label className="block text-sm font-medium mb-2">Specification/Grade</label>
                              <Input
                                value={product.specification}
                                onChange={(e) => updateProduct(product.id, "specification", e.target.value)}
                                placeholder="e.g., ASTM A312 TP316L"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium mb-2">Size/Dimensions</label>
                              <Input
                                value={product.size}
                                onChange={(e) => updateProduct(product.id, "size", e.target.value)}
                                placeholder="e.g., 2&quot; SCH40, 10mm x 1000mm"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium mb-2">Quantity *</label>
                              <Input
                                required
                                value={product.quantity}
                                onChange={(e) => updateProduct(product.id, "quantity", e.target.value)}
                                placeholder="Enter quantity"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium mb-2">Unit</label>
                              <Select
                                value={product.unit}
                                onValueChange={(value) => updateProduct(product.id, "unit", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select unit" />
                                </SelectTrigger>
                                <SelectContent>
                                  {units.map((unit) => (
                                    <SelectItem key={unit} value={unit}>
                                      {unit}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium mb-2">Additional Requirements</label>
                      <Textarea
                        rows={4}
                        value={formData.additionalRequirements}
                        onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
                        placeholder="Please specify any additional requirements such as certifications needed, delivery timeline, special packaging, testing requirements, etc."
                      />
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium mb-2">Attach Documents (Optional)</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600 mb-2">Upload drawings, specifications, or RFQ documents</p>
                        <p className="text-xs text-gray-500">Supported formats: PDF, DOC, DOCX, XLS, XLSX (Max 10MB)</p>
                        <Button type="button" variant="outline" className="mt-2">
                          Choose Files
                        </Button>
                      </div>
                    </div>

                    <div className="mt-8">
                      <Button type="submit" size="lg" className="w-full bg-red-600 hover:bg-red-700">
                        Submit RFQ
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Why Choose Us for RFQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Dhanvika Global?</h2>
            <p className="text-lg text-gray-600">What you can expect from our quotation process</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Quick Response</h3>
                <p className="text-gray-600 text-sm">
                  Receive detailed quotations within 1-2 business days with comprehensive specifications and pricing.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <FileText className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Detailed Documentation</h3>
                <p className="text-gray-600 text-sm">
                  Complete technical specifications, material certificates, and compliance documentation included.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <CheckCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Competitive Pricing</h3>
                <p className="text-gray-600 text-sm">
                  Best-in-market pricing with transparent cost breakdown and no hidden charges.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
