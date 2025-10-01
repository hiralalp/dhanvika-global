import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"; // Assuming you have a table component
import { Download, FileText, Calculator, Wrench, Info } from "lucide-react"; // Assuming you have these icons

export default function ValvesPage() {
  const gateValveTypes = [
    {
      title: "Flanged Gate Valve",
      description: "Various materials including Stainless Steel 304, Alloy Steel, Inconel 600, Nickel Alloy 200, Duplex 2205, Incoloy 800, Monel 400.",
      image: "/valve/ss-gate-img.jpg", // Replace with actual image path
    },
    {
      title: "Knife Gate Valve",
      description: "Available in materials like Stainless Steel 304, Alloy Steel, Inconel 600, Nickel Alloy 200, Duplex 2205, Incoloy 800, Hastelloy C22.",
      image: "/valve/knife-gate-valve.jpg", // Replace with actual image path
    },
    {
      title: "Groove End Gate Valve",
      description: "Offered in materials such as Stainless Steel 304, Alloy Steel, Hastelloy C22, Nickel Alloy 200, Duplex 2205, Incoloy 800, Monel 400.",
      image: "/valve/groove-gate-valve.jpg", // Replace with actual image path
    },
  ];

  const dinF5Parameters = [
    { model: 50, faceToFace: 150, handwheelDiameter: 138, flangeDiameter: 165, holeCenterDistance: 125, holeNumberAperture: "4-Φ18", flangeThickness: 19, bossHeight: 3, crownDiameter: 99, nominalPressure: "PN16" },
    { model: 65, faceToFace: 170, handwheelDiameter: 173, flangeDiameter: 185, holeCenterDistance: 145, holeNumberAperture: "4-Φ18", flangeThickness: 19, bossHeight: 3, crownDiameter: 118, nominalPressure: "" },
    { model: 80, faceToFace: 180, handwheelDiameter: 173, flangeDiameter: 200, holeCenterDistance: 160, holeNumberAperture: "8-Φ18", flangeThickness: 19, bossHeight: 3, crownDiameter: 132, nominalPressure: "" },
    { model: 100, faceToFace: 190, handwheelDiameter: 200, flangeDiameter: 220, holeCenterDistance: 180, holeNumberAperture: "8-Φ18", flangeThickness: 19, bossHeight: 3, crownDiameter: 156, nominalPressure: "" },
    { model: 125, faceToFace: 200, handwheelDiameter: 230, flangeDiameter: 250, holeCenterDistance: 210, holeNumberAperture: "8-Φ18", flangeThickness: 19, bossHeight: 3, crownDiameter: 184, nominalPressure: "" },
    { model: 150, faceToFace: 210, handwheelDiameter: 230, flangeDiameter: 285, holeCenterDistance: 240, holeNumberAperture: "8-Φ23", flangeThickness: 19, bossHeight: 3, crownDiameter: 211, nominalPressure: "" },
    { model: 200, faceToFace: 230, handwheelDiameter: 270, flangeDiameter: 340, holeCenterDistance: 295, holeNumberAperture: "12-Φ23", flangeThickness: 20, bossHeight: 3, crownDiameter: 266, nominalPressure: "" },
    { model: 250, faceToFace: 250, handwheelDiameter: 350, flangeDiameter: 395, holeCenterDistance: 350, holeNumberAperture: "12-Φ26", flangeThickness: 22, bossHeight: 3, crownDiameter: 319, nominalPressure: "" },
    { model: 300, faceToFace: 270, handwheelDiameter: 350, flangeDiameter: 445, holeCenterDistance: 400, holeNumberAperture: "12-Φ26", flangeThickness: 24.5, bossHeight: 4, crownDiameter: 370, nominalPressure: "" },
  ];

  const otherValveTypes = [
    "Globe Valves",
    "Check Valves",
    "Trunnion Mounted Ball Valves",
    "Pressure Seal Valves",
    "Nuclear Valves",
    "Oxygen Services Valves",
    "Fugitive Emission Valves",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Industrial Valves</h1>
          <p className="text-xl text-blue-100">
            Comprehensive range of high-quality industrial valves for various applications and pressure requirements.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Quality Valves</h2>
              <p className="text-lg text-gray-700 mb-6">
                We supply a wide variety of industrial valves designed for reliable performance in demanding environments. Our valves are manufactured to international standards and available in various materials, sizes, and pressure classes.
              </p>
              <p className="text-gray-700 mb-6">
                Whether you need valves for high-pressure, high-temperature, or corrosive applications, we offer solutions to meet your specific requirements with complete material test certificates and traceability documentation.
              </p>
              {/* Add some key features of valves in general if available */}
            </div>
            <div>
              <Image
                src="/valve/ss-gate-img.jpg"
                alt="Industrial valves collection"
                width={600}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gate Valves Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Gate Valves</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Gate valves are primarily used as a shut-off valve, designed for full flow and minimal pressure drop.
            </p>
          </div>

          <Tabs defaultValue="types" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="types">Types</TabsTrigger>
              <TabsTrigger value="parameters">DIN F5 Parameters</TabsTrigger>
              <TabsTrigger value="details">Technical Details</TabsTrigger>
            </TabsList>

            <TabsContent value="types" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {gateValveTypes.map((valveType, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                      <Image
                        src={valveType.image}
                        alt={valveType.title}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="p-6">
                        <h3 className="text-lg font-semibold mb-3">{valveType.title}</h3>
                        <p className="text-gray-600 text-sm">{valveType.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="parameters" className="mt-8">
              <h3 className="text-xl font-semibold mb-4">DIN F5 Gate Valve Product Parameters</h3>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Model DN</TableHead>
                      <TableHead>Face to Face L-mm</TableHead>
                      <TableHead>Hand wheel diameter D-mm</TableHead>
                      <TableHead>Flange diameter d-mm</TableHead>
                      <TableHead>Hole center distance c-mm</TableHead>
                      <TableHead>Hole number and aperture x-n</TableHead>
                      <TableHead>Flange thickness (containing water) T-mm</TableHead>
                      <TableHead>Boss height f-mm</TableHead>
                      <TableHead>Crown diameter g-mm</TableHead>
                      <TableHead>Nominal Pressure</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dinF5Parameters.map((param, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{param.model}</TableCell>
                        <TableCell>{param.faceToFace}</TableCell>
                        <TableCell>{param.handwheelDiameter}</TableCell>
                        <TableCell>{param.flangeDiameter}</TableCell>
                        <TableCell>{param.holeCenterDistance}</TableCell>
                        <TableCell>{param.holeNumberAperture}</TableCell>
                        <TableCell>{param.flangeThickness}</TableCell>
                        <TableCell>{param.bossHeight}</TableCell>
                        <TableCell>{param.crownDiameter}</TableCell>
                        <TableCell>{param.nominalPressure}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="details" className="mt-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>General Specifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center"><Info className="w-4 h-4 mr-2 text-blue-600" /> Design: API 600, API 602, API 603, API 6D</div>
                    <div className="flex items-center"><Info className="w-4 h-4 mr-2 text-blue-600" /> Pressure Rating: ANSI 150#, 300#, 600#, 900#, 1500#, 2500#, DIN PN10, PN16, PN25, PN40</div>
                    <div className="flex items-center"><Info className="w-4 h-4 mr-2 text-blue-600" /> Size: 1/2" to 60"</div>
                    <div className="flex items-center"><Info className="w-4 h-4 mr-2 text-blue-600" /> Materials: Stainless Steel, Carbon Steel, Alloy Steel, Duplex Steel, Nickel Alloy, etc.</div>
                    <div className="flex items-center"><Info className="w-4 h-4 mr-2 text-blue-600" /> End Connections: Flanged, Butt-Weld, Socket-Weld, Threaded, Grooved</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Construction Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                     <div className="flex items-center"><Wrench className="w-4 h-4 mr-2 text-green-600" /> Body Style: Bolted Bonnet, Pressure Seal Bonnet</div>
                     <div className="flex items-center"><Wrench className="w-4 h-4 mr-2 text-green-600" /> Stem: Rising Stem, Non-Rising Stem</div>
                     <div className="flex items-center"><Wrench className="w-4 h-4 mr-2 text-green-600" /> Operation: Handwheel, Gear Operated, Electric Actuated</div>
                     <div className="flex items-center"><Wrench className="w-4 h-4 mr-2 text-green-600" /> Wedge: Solid Wedge, Flexible Wedge, Split Wedge, Dual Disc</div>
                     <div className="flex items-center"><Wrench className="w-4 h-4 mr-2 text-green-600" /> Seat: Integral Seat, Renewable Seat, Seal Welded Seat</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Other Valve Types Section */}
       <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Other Valve Types Available</h2>
          <p className="text-lg text-gray-600 mb-8">
            In addition to Gate Valves, we offer a variety of other industrial valve types.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {otherValveTypes.map((valveType, index) => (
              <Button key={index} variant="outline" size="lg" className="border-blue-900 text-blue-900 hover:bg-blue-100">
                {valveType}
              </Button>
            ))}
          </div>
        </div>
      </section>


      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Industrial Valves?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us for detailed specifications, pricing, and availability of our industrial valve range.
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