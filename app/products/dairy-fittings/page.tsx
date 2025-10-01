import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"; // Assuming you have a table component
import { Download, FileText, Calculator, Wrench, Info } from "lucide-react"; // Assuming you have these icons

export default function DairyFittingsPage() {
  const dairyFittingTypes = [
    {
      title: "Dairy Elbows",
      description: "Available in various bends and radii like 90 Degree Elbow, 45 Degree Elbow, 180 Degree Return Bend etc.",
      image: "/dairy-fitting/dairy-90-degree-elbow.jpg", // Replace with actual image path
    },
    {
      title: "Dairy Tees",
      description: "Includes Equal Tee, Reducing Tee, and Bar Tee in various sizes.",
      image: "/dairy-fitting/ss-dairy-tee.jpg", // Replace with actual image path
    },
    {
      title: "Dairy Reducers",
      description: "Concentric and Eccentric Reducers available in different dimensions.",
      image: "/dairy-fitting/ss-dairy-reducers.jpg", // Replace with actual image path
    },
    {
      title: "Dairy Unions",
      description: "Consists of Nut, Liner and Male part, available in various standards.",
      image: "/dairy-fitting/Stainless-Steel-Sms-Unions.jpg", // Replace with actual image path
    },
    {
      title: "Dairy Clamps",
      description: "Different types of clamps like Single Pin Clamp, Double Pin Clamp, Three Piece Clamp.",
      image: "/dairy-fitting/ss-triclover-clamps.jpg", // Replace with actual image path
    },
    {
      title: "Dairy Ferrules",
      description: "Available in various lengths and diameters for welding or expanding.",
      image: "/dairy-fitting/ferrule-tube-fitting.jpg", // Replace with actual image path
    },
    {
      title: "Dairy Cross",
      description: "Used for connecting four pipes at a junction.",
      image: "/dairy-fitting/ss-dairy-four-way-cross.jpg", // Replace with actual image path
    },
  ];

  const technicalSpecifications = [
    "Standards: ASTM A403, ASME B16.9, DIN, JIS, etc.",
    "Material Grades: Stainless Steel 304, 316, 304L, 316L",
    "Size Range: 1/2\" to 12\"",
    "Surface Finish: Food Grade Polished (ID/OD)",
    "End Connections: Butt-Weld, Clamp, Threaded, Bevel Seat",
    "Applications: Dairy, Food Processing, Pharmaceutical, Beverage Industries",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Dairy Fittings</h1>
          <p className="text-xl text-blue-100">
            High-quality stainless steel dairy fittings for hygienic applications.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Dairy Fittings</h2>
              <p className="text-lg text-gray-700 mb-6">
                We offer a comprehensive range of stainless steel dairy fittings designed to meet the stringent hygienic requirements of the dairy, food processing, pharmaceutical, and beverage industries. Our fittings are manufactured from high-quality stainless steel (SS304, SS316, SS304L, SS316L) and feature a smooth, polished surface for easy cleaning and sanitation.
              </p>
              <p className="text-gray-700 mb-6">
                Our dairy fittings are available in various types, sizes, and end connections to suit your specific needs. We ensure all our products conform to international standards and provide necessary material test certificates.
              </p>
            </div>
            <div>
              <Image
                src="/dairy-fitting/Dairy-Fitting.png" // Replace with actual image path
                alt="Dairy Fittings Collection"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Types of Dairy Fittings Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Types of Dairy Fittings</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We supply a wide variety of stainless steel dairy fittings.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dairyFittingTypes.map((fittingType, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Image
                    src={fittingType.image}
                    alt={fittingType.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-3">{fittingType.title}</h3>
                    <p className="text-gray-600 text-sm">{fittingType.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications Section */}
       <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Technical Specifications</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {technicalSpecifications.map((spec, index) => (
              <div key={index} className="flex items-center text-lg text-gray-700">
                <Info className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0" />
                {spec}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Looking for Dairy Fittings?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, pricing, and availability of our dairy fittings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Request Quote
            </Button>
            {/* Add a Download Catalog button if applicable */}
            {/* <Button size="lg" variant="outline" className="border-white text-blue-900 hover:bg-white hover:text-blue-900">
              <Download className="w-4 h-4 mr-2" />
              Download Catalog
            </Button> */}
          </div>
        </div>
      </section>
    </div>
  );
} 