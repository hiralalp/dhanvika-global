import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react"; // Assuming you have these icons

export default function MonelPage() {
  const monelProducts = [
    {
      title: "Monel Pipes & Tubes",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product1.jpg", // Replace with actual image path
      description: "High-quality Monel pipes and tubes in various grades.",
    },
    {
      title: "Monel Sheets & Plates",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/duplexsheet-img.jpg", // Replace with actual image path
      description: "Monel sheets and plates in various thicknesses and finishes.",
    },
    {
      title: "Monel Round Bars & Rods",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product3.jpg", // Replace with actual image path
      description: "Precision Monel round bars and rods.",
    },
    {
      title: "Monel Pipe Fittings",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product4.jpg", // Replace with actual image path
      description: "Monel pipe fittings including elbows, tees, and reducers.",
    },
    {
      title: "Monel Forged Fittings",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product5.jpg", // Replace with actual image path
      description: "Forged Monel fittings for high-pressure applications.",
    },
    {
      title: "Monel Flanges",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product6.jpg", // Replace with actual image path
      description: "Monel flanges of various types and pressure ratings.",
    },
    {
      title: "Monel Fasteners",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product7.jpg", // Replace with actual image path
      description: "Monel fasteners including bolts, nuts, and washers.",
    },
    {
      title: "Monel Wire Mesh / Wire Netting",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product8.jpg", // Replace with actual image path
      description: "Monel wire mesh and netting for various uses.",
    },
    {
      title: "Monel Rings",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product9.jpg", // Replace with actual image path
      description: "Monel rings in different sizes and specifications.",
    },
    {
      title: "Monel Circles",
      grades: ["Monel 400", "Monel K500"],
      image: "/monel/ss-product10.jpg", // Replace with actual image path
      description: "Monel circles cut to various dimensions.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Monel Products</h1>
          <p className="text-xl text-blue-100">
            High-performance Nickel-Copper alloys (Monel) known for exceptional corrosion resistance in marine and
            chemical environments.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Monel Range</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive selection of Monel products available in various forms and grades.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {monelProducts.map((product, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Image
                    src={product.image}
                    alt={product.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{product.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Available Grades:</h4>
                      <div className="flex flex-wrap gap-1">
                        {product.grades.map((grade, gradeIndex) => (
                          <span key={gradeIndex} className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-1 rounded">
                            {grade}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Add a button or link for more details if available */}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Based on Sanghvi Overseas Contact Info */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Contact Us for Monel Requirements</h2>
          <p className="text-xl mb-8 text-gray-700">
            Get in touch with us for inquiries, specifications, and pricing on our Monel product range.
          </p>
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
            <div className="flex items-center text-gray-700">
              <Mail className="w-5 h-5 mr-2 text-blue-600" />
              <span>[email protected]</span> {/* Replace with your actual email */}
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-blue-600" />
              <span>+91 9256613380</span>
            </div>
            <div className="flex items-start text-gray-700 text-left md:text-center">
              <MapPin className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-1" />
              <span>
                Dhanvika Global
                <br className="hidden md:block" /> 601, Sinhgad B2D, M.P Mill Compound, Tardeo, Mumbai - 400034, India
              </span> {/* Replace with your actual address */}
            </div>
          </div>
          <Button size="lg" className="bg-red-600 hover:bg-red-700 mt-12">
            Request a Quote
          </Button>
        </div>
      </section>
    </div>
  );
} 