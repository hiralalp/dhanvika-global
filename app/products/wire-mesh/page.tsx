import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Info } from "lucide-react";

export default function WireMeshPage() {
  const wireMeshTypes = [
    {
      title: "Stainless Steel Wire Mesh",
      description: "High-quality SS wire mesh in various grades including 304, 316, 304L, 316L",
      image: "/wire-mesh/ss-304-wire-mesh-netting-wire.jpg",
    },
    {
      title: "Duplex Wire Mesh",
      description: "Superior corrosion resistance and strength for demanding applications",
      image: "/wire-mesh/ss-304-wire-mesh-netting-wire.jpg",
    },
    {
      title: "Nickel Alloy Wire Mesh",
      description: "Specialized wire mesh for high-temperature and corrosive environments",
      image: "/wire-mesh/ss-304-wire-mesh-netting-wire.jpg",
    },
    {
      title: "Monel Wire Mesh",
      description: "Excellent resistance to seawater and chemical environments",
      image: "/wire-mesh/ss-304-wire-mesh-netting-wire.jpg",
    },
    {
      title: "Hastelloy Wire Mesh",
      description: "Premium wire mesh for extreme chemical and temperature conditions",
      image: "/wire-mesh/ss-304-wire-mesh-netting-wire.jpg",
    },
    {
      title: "Inconel Wire Mesh",
      description: "High-performance wire mesh for aerospace and industrial applications",
      image: "/wire-mesh/ss-304-wire-mesh-netting-wire.jpg",
    },
  ];

  const pdwSpecifications = [
    { meshCount: "8X20", warpWire: "0.014", shuteWire: "0.0126", absoluteMicron: "330-350", nominalMicron: "280" },
    { meshCount: "12X64", warpWire: "0.024", shuteWire: "0.0165", absoluteMicron: "270-290", nominalMicron: "200" },
    { meshCount: "14X88", warpWire: "0.02", shuteWire: "0.013", absoluteMicron: "220-240", nominalMicron: "150" },
    { meshCount: "16X80", warpWire: "0.0169", shuteWire: "0.0134", absoluteMicron: "225-235", nominalMicron: "140" },
    { meshCount: "24X110", warpWire: "0.015", shuteWire: "0.01", absoluteMicron: "115-125", nominalMicron: "80" },
    { meshCount: "30X150", warpWire: "0.009", shuteWire: "0.007", absoluteMicron: "110-112", nominalMicron: "63" },
    { meshCount: "40X200", warpWire: "0.007", shuteWire: "0.0055", absoluteMicron: "70-75", nominalMicron: "55" },
    { meshCount: "50X250", warpWire: "0.0055", shuteWire: "0.0045", absoluteMicron: "58-63", nominalMicron: "40" },
  ];

  const applications = [
    "Construction Industry",
    "Industrial & Factory Applications",
    "Power Generation",
    "Civil Engineering",
    "Oil and Gas Industries",
    "Petrochemical Industries",
    "Engineering Industries",
    "Pulp and Paper Industry",
    "Aerospace",
    "Cement Industry",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Stainless Steel Wire Mesh</h1>
          <p className="text-xl text-blue-100">
            Premium quality wire mesh and wire netting for industrial applications
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Wire Mesh Solutions</h2>
              <p className="text-lg text-gray-700 mb-6">
                We supply high-quality stainless steel wire mesh and wire netting in various grades and specifications. Our wire mesh products are manufactured using premium materials and advanced technology to ensure superior performance and durability.
              </p>
              <p className="text-gray-700 mb-6">
                Our wire mesh range includes different weave types, mesh counts, and wire diameters to meet specific application requirements. We ensure all our products conform to international standards and provide necessary material test certificates.
              </p>
            </div>
            <div>
              <Image
                src="/wire-mesh/ss-304-wire-mesh-netting-wire.jpg"
                alt="Wire Mesh Collection"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Types of Wire Mesh Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Types of Wire Mesh</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer a comprehensive range of wire mesh products
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wireMeshTypes.map((meshType, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Image
                    src={meshType.image}
                    alt={meshType.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-3">{meshType.title}</h3>
                    <p className="text-gray-600 text-sm">{meshType.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">PDW Wire Mesh Specifications</h2>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mesh Count</TableHead>
                  <TableHead>Warp Wire (inches)</TableHead>
                  <TableHead>Shute Wire (inches)</TableHead>
                  <TableHead>Absolute Micron Rating</TableHead>
                  <TableHead>Nominal Micron Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pdwSpecifications.map((spec, index) => (
                  <TableRow key={index}>
                    <TableCell>{spec.meshCount}</TableCell>
                    <TableCell>{spec.warpWire}</TableCell>
                    <TableCell>{spec.shuteWire}</TableCell>
                    <TableCell>{spec.absoluteMicron}</TableCell>
                    <TableCell>{spec.nominalMicron}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Application Industries</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((application, index) => (
              <div key={index} className="flex items-center text-lg text-gray-700">
                <Info className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0" />
                {application}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Looking for Wire Mesh Solutions?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, pricing, and availability of our wire mesh products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Request Quote
            </Button>
            <Button size="lg" variant="outline" className="border-white text-blue-900 hover:bg-white hover:text-blue-900" asChild>
              <a href="/dhanvika_global_catalog.pdf" download>
                <Download className="w-4 h-4 mr-2" />
                Download Catalog
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
} 