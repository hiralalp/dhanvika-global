import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, FileText, Download } from "lucide-react"


export default function FastenersPage() {
  const fastenerTypes = [
    {
      title: "Stainless Steel Bolts",
      description: "High-quality stainless steel bolts in various grades for corrosion resistance and strength.",
      image: "/fastners/stainless-steel-fasteners-fittings.jpg?height=300&width=400",
      href: "/products/stainless-steel-bolts",
      types: ["Hex Bolts", "Socket Head Cap Screws", "Carriage Bolts", "U-Bolts"],
      grades: ["SS 304", "SS 316", "SS 321", "SS 347"],
      applications: ["Marine", "Chemical", "Food Processing", "Architecture"],
    },
    {
      title: "Duplex Steel Fasteners",
      description: "Superior strength and corrosion resistance for demanding offshore and chemical applications.",
      image: "/fastners/duplex-steel-fasteners.jpg",
      href: "/products/duplex-steel-fasteners",
      types: ["Heavy Hex Bolts", "Stud Bolts", "Hex Nuts", "Washers"],
      grades: ["UNS S32205", "UNS S32750", "UNS S32760"],
      applications: ["Offshore", "Oil & Gas", "Chemical Processing", "Desalination"],
    },
    {
      title: "Alloy Steel Fasteners",
      description: "High-strength fasteners for high-temperature and high-pressure applications.",
      image: "/fastners/alloy-steel-fasteners.jpg",
      href: "/products/alloy-steel-fasteners",
      types: ["High Tensile Bolts", "Socket Screws", "Set Screws", "Threaded Rods"],
      grades: ["ASTM A193 B7", "ASTM A320 L7", "ASTM A453"],
      applications: ["Power Plants", "Petrochemical", "High Temperature", "Pressure Vessels"],
    },
    {
      title: "Inconel Fasteners",
      description: "Exceptional high-temperature strength and oxidation resistance for aerospace applications.",
      image: "/fastners/inconel-600-601-625-fasteners.jpg",
      href: "/products/inconel-fasteners",
      types: ["Aerospace Bolts", "High Temp Screws", "Turbine Bolts", "Engine Fasteners"],
      grades: ["Inconel 600", "Inconel 625", "Inconel 718"],
      applications: ["Aerospace", "Gas Turbines", "Nuclear", "High Temperature"],
    },
    {
      title: "Hastelloy Fasteners",
      description: "Outstanding corrosion resistance for the most aggressive chemical environments.",
      image: "/fastners/hastelloy-c276-c22-b2-fasteners.jpg",
      href: "/products/hastelloy-fasteners",
      types: ["Chemical Bolts", "Corrosion Resistant Screws", "Specialty Nuts"],
      grades: ["Hastelloy C-276", "Hastelloy C-22", "Hastelloy B-3"],
      applications: ["Chemical Processing", "Pollution Control", "Flue Gas", "Acid Environments"],
    },
    {
      title: "Monel Fasteners",
      description: "Excellent corrosion resistance in marine and chemical environments.",
      image: "/fastners/nickel-alloy-fasteners.jpg",
      href: "/products/monel-fasteners",
      types: ["Marine Bolts", "Pump Bolts", "Valve Bolts", "Propeller Bolts"],
      grades: ["Monel 400", "Monel K-500"],
      applications: ["Marine Hardware", "Pump Components", "Valve Trim", "Propeller Shafts"],
    },
  ]

  const boltGrades = [
    { grade: "ASTM A193 B7", material: "Alloy Steel", tensile: "125 ksi", yield: "105 ksi", temp: "540°C" },
    { grade: "ASTM A193 B8", material: "SS 304", tensile: "75 ksi", yield: "30 ksi", temp: "815°C" },
    { grade: "ASTM A193 B8M", material: "SS 316", tensile: "75 ksi", yield: "30 ksi", temp: "815°C" },
    { grade: "ASTM A193 B8T", material: "SS 321", tensile: "75 ksi", yield: "30 ksi", temp: "815°C" },
    { grade: "ASTM A453 660", material: "Inconel 660", tensile: "95 ksi", yield: "35 ksi", temp: "700°C" },
    { grade: "ASTM A453 718", material: "Inconel 718", tensile: "180 ksi", yield: "150 ksi", temp: "650°C" },
  ]

  const nutGrades = [
    { grade: "ASTM A194 2H", material: "Carbon Steel", hardness: "HRC 22-32", temp: "540°C" },
    { grade: "ASTM A194 8", material: "SS 304", hardness: "HRB 95 max", temp: "815°C" },
    { grade: "ASTM A194 8M", material: "SS 316", hardness: "HRB 95 max", temp: "815°C" },
    { grade: "ASTM A194 8T", material: "SS 321", hardness: "HRB 95 max", temp: "815°C" },
    { grade: "ASTM A194 7", material: "Alloy Steel", hardness: "HRC 35 max", temp: "540°C" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Fasteners</h1>
            <p className="text-xl text-blue-100">
              Comprehensive range of high-quality fasteners including bolts, nuts, screws, and washers in stainless
              steel, alloy steel, and specialty materials for critical applications.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Quality Fasteners</h2>
              <p className="text-lg text-gray-700 mb-6">
                Dhanvika Global supplies a comprehensive range of fasteners manufactured to international standards
                including ASTM A193, ASTM A194, ASTM A320, and DIN specifications. Our fasteners are designed for
                reliable performance in demanding applications across various industries.
              </p>
              <p className="text-gray-700 mb-6">
                From standard hex bolts to specialized aerospace fasteners, we offer complete solutions with full
                material traceability and certification. All fasteners undergo rigorous quality control testing
                including tensile strength, hardness, and dimensional verification.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>ASTM/DIN Standards</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Full Material Traceability</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Custom Specifications</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Complete Test Certificates</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/fastners/nickel-alloy-fasteners.jpg"
                alt="Various fasteners collection"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Fastener Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of fasteners in various materials and specifications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fastenerTypes.map((fastener, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Image
                    src={fastener.image || "/placeholder.svg"}
                    alt={fastener.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-3">{fastener.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{fastener.description}</p>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Fastener Types:</h4>
                      <div className="space-y-1">
                        {fastener.types.slice(0, 3).map((type, typeIndex) => (
                          <div key={typeIndex} className="text-xs text-gray-500">
                            • {type}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Available Grades:</h4>
                      <div className="flex flex-wrap gap-1">
                        {fastener.grades.slice(0, 2).map((grade, gradeIndex) => (
                          <Badge key={gradeIndex} variant="outline" className="text-xs">
                            {grade}
                          </Badge>
                        ))}
                        {fastener.grades.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{fastener.grades.length - 2} more
                          </Badge>
                        )}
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
          <Tabs defaultValue="bolts" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="bolts">Bolt Specifications</TabsTrigger>
              <TabsTrigger value="nuts">Nut Specifications</TabsTrigger>
              <TabsTrigger value="standards">Standards</TabsTrigger>
            </TabsList>

            <TabsContent value="bolts" className="mt-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-3 text-left">Grade</th>
                      <th className="border border-gray-300 p-3 text-left">Material</th>
                      <th className="border border-gray-300 p-3 text-left">Tensile Strength</th>
                      <th className="border border-gray-300 p-3 text-left">Yield Strength</th>
                      <th className="border border-gray-300 p-3 text-left">Max Temp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {boltGrades.map((bolt, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                        <td className="border border-gray-300 p-3 font-medium">{bolt.grade}</td>
                        <td className="border border-gray-300 p-3">{bolt.material}</td>
                        <td className="border border-gray-300 p-3">{bolt.tensile}</td>
                        <td className="border border-gray-300 p-3">{bolt.yield}</td>
                        <td className="border border-gray-300 p-3">{bolt.temp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="nuts" className="mt-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-3 text-left">Grade</th>
                      <th className="border border-gray-300 p-3 text-left">Material</th>
                      <th className="border border-gray-300 p-3 text-left">Hardness</th>
                      <th className="border border-gray-300 p-3 text-left">Max Temperature</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nutGrades.map((nut, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                        <td className="border border-gray-300 p-3 font-medium">{nut.grade}</td>
                        <td className="border border-gray-300 p-3">{nut.material}</td>
                        <td className="border border-gray-300 p-3">{nut.hardness}</td>
                        <td className="border border-gray-300 p-3">{nut.temp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="standards" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">ASTM Standards</h3>
                  <div className="space-y-3">
                    {[
                      "ASTM A193 - Alloy-Steel and Stainless Steel Bolting",
                      "ASTM A194 - Carbon and Alloy Steel Nuts",
                      "ASTM A320 - Alloy-Steel and Stainless Steel Bolting",
                      "ASTM A453 - High Temperature Bolting",
                      "ASTM F593 - Stainless Steel Bolts, Hex Cap Screws",
                      "ASTM F594 - Stainless Steel Nuts",
                    ].map((standard, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{standard}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">DIN Standards</h3>
                  <div className="space-y-3">
                    {[
                      "DIN 931 - Hexagon Head Bolts",
                      "DIN 933 - Hexagon Head Screws",
                      "DIN 934 - Hexagon Nuts",
                      "DIN 6912 - Socket Head Cap Screws",
                      "DIN 7991 - Countersunk Head Screws",
                      "DIN 125 - Washers",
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
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Fasteners?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, material certificates, and pricing for our complete fastener range.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              <Link href="/contact">Request Quote</Link>
              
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
