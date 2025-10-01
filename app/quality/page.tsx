import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Award, CheckCircle, FileText, Microscope, Settings, Globe, Users, Clock, Target } from "lucide-react"

export default function QualityPage() {
  const certifications = [
    {
      title: "ISO 9001:2015",
      description:
        "Quality Management System certification ensuring consistent quality standards across all operations.",
      icon: Award,
      status: "Certified",
    },
    {
      title: "PED Certification",
      description: "Pressure Equipment Directive compliance for European market requirements and safety standards.",
      icon: Shield,
      status: "Certified",
    },
    {
      title: "ASTM/ASME Standards",
      description: "Full compliance with American standards for materials testing and manufacturing processes.",
      icon: FileText,
      status: "Compliant",
    },
    {
      title: "EN Standards",
      description: "European Norm standards compliance for materials and manufacturing processes.",
      icon: Globe,
      status: "Compliant",
    },
    {
      title: "DIN Standards",
      description: "German Institute for Standardization compliance for precision and quality requirements.",
      icon: Settings,
      status: "Compliant",
    },
    {
      title: "Third Party Inspection",
      description: "Approved by leading inspection agencies like SGS, TUV, BV, and Lloyd's Register.",
      icon: Users,
      status: "Approved",
    },
  ]

  const qualityProcesses = [
    {
      title: "Material Inspection",
      description:
        "Incoming raw material checks using advanced spectro analysis and chemical composition verification.",
      icon: Microscope,
    },
    {
      title: "Dimensional Inspection",
      description: "Precision measurement using calibrated instruments to ensure exact specifications are met.",
      icon: Target,
    },
    {
      title: "Non-Destructive Testing",
      description: "Ultrasonic testing, hydro testing, and other NDT methods to verify material integrity.",
      icon: Settings,
    },
    {
      title: "Final Quality Check",
      description: "Comprehensive pre-dispatch inspection ensuring all products meet specified requirements.",
      icon: CheckCircle,
    },
  ]

  const testingCapabilities = [
    "Chemical Composition Analysis",
    "Mechanical Testing (Tensile, Yield, Elongation)",
    "Hardness Testing (Brinell, Rockwell, Vickers)",
    "Impact Testing (Charpy V-Notch)",
    "Intergranular Corrosion Testing",
    "Ultrasonic Testing (UT)",
    "Radiographic Testing (RT)",
    "Magnetic Particle Testing (MT)",
    "Liquid Penetrant Testing (PT)",
    "Hydrostatic Testing",
    "Pneumatic Testing",
    "Dimensional Verification",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">We Believe in Quality</h1>
            <p className="text-xl text-blue-100">
              Quality is not just our commitment—it's our foundation. Every product undergoes rigorous testing and
              inspection to ensure it meets the highest international standards.
            </p>
          </div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Quality Commitment</h2>
              <p className="text-lg text-gray-700 mb-6">
                At Dhanvika Global, quality is paramount. We have established a dedicated quality control department
                equipped with advanced inspection tools and staffed by experienced professionals who ensure every pipe,
                fitting, flange, and component meets stringent quality standards.
              </p>
              <p className="text-gray-700 mb-6">
                Our quality management system is designed to provide consistent, reliable products that exceed customer
                expectations. From material sourcing to final delivery, every step is monitored and controlled to
                maintain the highest standards of excellence.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>100% Material Traceability</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Advanced Testing Equipment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Experienced Quality Team</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>International Standards</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/industries/quality-control.jpg?height=500&width=600"
                alt="Quality control laboratory"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality Control Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Quality Control Process</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our systematic approach ensures quality at every stage of production and delivery
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityProcesses.map((process, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <process.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{process.title}</h3>
                  <p className="text-gray-600 text-sm">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Certifications & Standards</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our commitment to quality is backed by internationally recognized certifications and standards compliance
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <cert.icon className="w-8 h-8 text-blue-600" />
                    <Badge variant={cert.status === "Certified" ? "default" : "secondary"}>{cert.status}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{cert.title}</h3>
                  <p className="text-gray-600 text-sm">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testing Capabilities */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/industries/pmi-inspection.jpg?height=400&width=600"
                alt="Testing laboratory equipment"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Testing & Inspection Capabilities</h2>
              <p className="text-gray-700 mb-6">
                Our state-of-the-art testing facilities and partnerships with leading inspection agencies ensure
                comprehensive quality verification for all products.
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {testingCapabilities.map((capability, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{capability}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Guarantees */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Quality Guarantees</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We stand behind our products with comprehensive quality guarantees and documentation
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Material Test Certificates</h3>
                <p className="text-gray-600 text-sm">
                  All products supplied with manufacturer test certificates (MTC) and laboratory reports as required.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Third Party Inspection</h3>
                <p className="text-gray-600 text-sm">
                  Third-party inspection available from agencies like SGS, TUV, BV, and Lloyd's Register on request.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Clock className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3">Full Traceability</h3>
                <p className="text-gray-600 text-sm">
                  Complete traceability of products from raw material source to final delivery with detailed
                  documentation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Quality You Can Trust</h2>
          <p className="text-xl mb-8 text-blue-100">
            Experience the Dhanvika Global difference with products that meet the highest quality standards in the
            industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Request Quality Documentation
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900">
              Download Certificates
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
