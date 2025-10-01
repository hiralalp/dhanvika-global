import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  CheckCircle,
  Settings,
  DollarSign,
  Factory,
  Plane,
  Building,
  Zap,
  Ship,
  Wrench,
  Users,
  Globe,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Your One-Stop Solution for Stainless Steel
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Dhanvika Global is a leading supplier and exporter of high-quality stainless steel, alloy steel, and
                specialty metal products serving industries worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  Request Quote
                </Button>
                </Link>
                <Link href="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
                >
                  View Products
                </Button>
                </Link>
                
                <Link href="/metal-calculator">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
                  >
                    Metal Calculator
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/industries/stainless-steel-fittinghero.jpg?height=400&width=600"
                alt="Steel pipes and industrial equipment"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Welcome to Dhanvika Global</h2>
            <p className="text-lg text-gray-700 mb-8">
              Dhanvika Global is one of India's leading suppliers of stainless steel pipe fittings, flanges, tubes,
              sheets, and related products, serving diverse industrial sectors worldwide. We have built a reputation for delivering quality products with timely worldwide deliveries.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality Assurance</h3>
                <p className="text-gray-600">
                  Rigorous quality control processes ensuring top-grade products that meet international standards.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Customized Solutions</h3>
                <p className="text-gray-600">
                  Tailor-made products and sizes as per client requirements with flexible manufacturing capabilities.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Competitive Pricing</h3>
                <p className="text-gray-600">
                  Cost-effective solutions without compromising on quality, offering excellent value for money.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-blue-200">Applications/Industries</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-blue-200">Product Categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">80+</div>
              <div className="text-blue-200">Product Range</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-blue-200">Product Grades</div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Products</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive range of high-quality steel products for various industrial applications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Image
                  src="/pipes-and-tubes/seamless-pipes.jpg"
                  alt="Pipes and Tubes"
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Pipes & Tubes</h3>
                <p className="text-gray-600 mb-4">
                  Stainless steel, carbon steel, alloy steel, and specialty pipes in various grades and sizes.
                </p>
                <div className="space-y-1 text-sm text-gray-500 mb-4">
                  <div>• SS 304L Pipes</div>
                  <div>• SS 316Ti Pipes</div>
                  <div>• Duplex Steel Pipes</div>
                  <div>• Inconel Pipes</div>
                </div>
                <Link href="/products/pipes-and-tubes">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Image
                  src="/pipe-fittings/ss-pipe-fittings.jpg?height=200&width=300"
                  alt="Pipe Fittings"
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Pipe Fittings</h3>
                <p className="text-gray-600 mb-4">
                  Buttweld fittings including elbows, tees, reducers, and caps in various materials.
                </p>
                <div className="space-y-1 text-sm text-gray-500 mb-4">
                  <div>• Stainless Steel Fittings</div>
                  <div>• Alloy Steel Fittings</div>
                  <div>• Nickel Alloy Fittings</div>
                  <div>• Forged Fittings</div>
                </div>
                <Link href="/products/pipe-fittings">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Image
                  src="/flanges/ss-flanges.jpg?height=200&width=300"
                  alt="Flanges"
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Flanges</h3>
                <p className="text-gray-600 mb-4">
                  Complete range of flanges in stainless steel, carbon steel, and specialty alloys.
                </p>
                <div className="space-y-1 text-sm text-gray-500 mb-4">
                  <div>• Weld Neck Flanges</div>
                  <div>• Slip-On Flanges</div>
                  <div>• Blind Flanges</div>
                  <div>• Socket Weld Flanges</div>
                </div>
                <Link href="/products/flanges">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Image
                  src="/sheets-and-plates/ss-304-sheets-plate.jpg?height=200&width=300"
                  alt="Sheets and Plates"
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Sheets & Plates</h3>
                <p className="text-gray-600 mb-4">
                  High-quality sheets and plates in various thicknesses and finishes.
                </p>
                <div className="space-y-1 text-sm text-gray-500 mb-4">
                  <div>• Stainless Steel Sheets</div>
                  <div>• Carbon Steel Plates</div>
                  <div>• Alloy Steel Plates</div>
                  <div>• Duplex Steel Sheets</div>
                </div>
                <Link href="/products/sheets-and-plates">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Image
                  src="/fastners/alloy-steel-fasteners.jpg?height=200&width=300"
                  alt="Fasteners"
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Fasteners</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive range of bolts, nuts, screws, and washers in various materials.
                </p>
                <div className="space-y-1 text-sm text-gray-500 mb-4">
                  <div>• Stainless Steel Bolts</div>
                  <div>• Alloy Steel Fasteners</div>
                  <div>• Duplex Steel Bolts</div>
                  <div>• Specialty Fasteners</div>
                </div>
                <Link href="/products/fasteners">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Image
                  src="/round-bars-and-rods/inconel-rod-img.jpg"
                  alt="Round Bars and Rods"
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Round Bars & Rods</h3>
                <p className="text-gray-600 mb-4">Precision round bars and rods in various diameters and lengths.</p>
                <div className="space-y-1 text-sm text-gray-500 mb-4">
                  <div>• Stainless Steel Bars</div>
                  <div>• Carbon Steel Rods</div>
                  <div>• Alloy Steel Bars</div>
                  <div>• Nickel Alloy Rods</div>
                </div>
                <Link href="/products/round-bars-rods">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our cutting-edge products are revolutionizing multiple industries by providing reliable, high-quality
              components for critical applications.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Factory className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Oil & Gas</h3>
              <p className="text-gray-600 text-sm">
                Pipes, flanges, and fittings for refineries, offshore rigs, and petrochemical plants.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plane className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Aerospace</h3>
              <p className="text-gray-600 text-sm">
                Specialty alloys and precision components for aircraft manufacturing and defense.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Construction</h3>
              <p className="text-gray-600 text-sm">
                Structural steel plates, fasteners, and pipes for infrastructure projects.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Power Generation</h3>
              <p className="text-gray-600 text-sm">
                Boiler tubes and high-temperature alloys for thermal and nuclear power plants.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Ship className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Marine</h3>
              <p className="text-gray-600 text-sm">
                Corrosion-resistant materials for shipbuilding and offshore platforms.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Chemical Processing</h3>
              <p className="text-gray-600 text-sm">
                Corrosion-resistant alloys for chemical plants and fertilizer complexes.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Food & Dairy</h3>
              <p className="text-gray-600 text-sm">
                Hygienic stainless steel fittings and tubes for food processing plants.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Pharmaceuticals</h3>
              <p className="text-gray-600 text-sm">
                High-purity stainless steel components for drug manufacturing facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">Contact us today for a quote or to discuss your requirements</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Request Quote
            </Button>
          </Link>
          <Link href="/contact">
          <Button size="lg" variant="outline" className="border-white text-blue-900 hover:bg-white hover:text-blue-900">
              Contact Us
            </Button>
          </Link>
            
          </div>
        </div>
      </section>
    </div>
  )
}
