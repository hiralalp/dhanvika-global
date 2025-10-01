import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calculator, FileText, Phone } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Duplex & Super Duplex Steel Flanges | Dhanvika Global",
  description:
    "High-performance duplex and super duplex steel flanges with superior corrosion resistance. S32205, S32750, S32760 grades for marine and chemical applications.",
}

export default function DuplexSuperDuplexSteelFlangesPage() {
  const grades = [
    {
      grade: "S32205 (2205)",
      description: "Standard duplex stainless steel",
      pren: "35",
      applications: "Oil & gas, chemical processing, marine environments",
      corrosionResistance: "Excellent resistance to chloride stress corrosion cracking",
    },
    {
      grade: "S32750 (2507)",
      description: "Super duplex stainless steel",
      pren: "42",
      applications: "Seawater systems, chemical tankers, offshore platforms",
      corrosionResistance: "Superior resistance to pitting and crevice corrosion",
    },
    {
      grade: "S32760 (Zeron 100)",
      description: "Super duplex with enhanced properties",
      pren: "42+",
      applications: "Severe marine environments, chemical processing",
      corrosionResistance: "Outstanding resistance to all forms of corrosion",
    },
    {
      grade: "S31803",
      description: "Lean duplex stainless steel",
      pren: "32",
      applications: "Structural applications, heat exchangers",
      corrosionResistance: "Good general corrosion resistance",
    },
    {
      grade: "S32550",
      description: "Super duplex stainless steel",
      pren: "38",
      applications: "Chemical processing, pulp & paper industry",
      corrosionResistance: "Excellent resistance to organic acids",
    },
  ]

  const flangeTypes = [
    {
      type: "Weld Neck Flanges",
      description: "Butt welded to pipe, provides smooth bore and excellent strength",
      applications: "High pressure and temperature applications, critical services",
    },
    {
      type: "Slip On Flanges",
      description: "Slipped over pipe and fillet welded, economical option",
      applications: "Low to medium pressure applications, easy installation",
    },
    {
      type: "Socket Weld Flanges",
      description: "Pipe inserted into socket and fillet welded",
      applications: "Small bore piping, high pressure applications",
    },
    {
      type: "Threaded Flanges",
      description: "Screwed onto pipe without welding",
      applications: "Low pressure, non-critical applications",
    },
    {
      type: "Blind Flanges",
      description: "Solid disc used to close pipe ends or vessel openings",
      applications: "Pressure testing, future connections, vessel closures",
    },
    {
      type: "Lap Joint Flanges",
      description: "Used with stub ends, allows easy alignment",
      applications: "Frequent dismantling, dissimilar metals, lined systems",
    },
  ]

  const advantages = [
    {
      title: "Superior Corrosion Resistance",
      description:
        "Excellent resistance to pitting, crevice corrosion, and stress corrosion cracking in chloride environments",
    },
    {
      title: "High Strength",
      description: "Approximately twice the yield strength of austenitic stainless steels",
    },
    {
      title: "Cost Effective",
      description: "Lower lifecycle costs due to extended service life and reduced maintenance",
    },
    {
      title: "Temperature Performance",
      description: "Good mechanical properties at both low and elevated temperatures",
    },
    {
      title: "Weldability",
      description: "Good weldability with proper procedures and filler materials",
    },
    {
      title: "Magnetic Properties",
      description: "Ferromagnetic properties useful for certain applications",
    },
  ]

  const applications = [
    {
      industry: "Marine & Offshore",
      applications: ["Seawater systems", "Offshore platforms", "Subsea equipment", "Marine vessels"],
    },
    {
      industry: "Chemical Processing",
      applications: ["Chemical reactors", "Heat exchangers", "Storage tanks", "Process piping"],
    },
    {
      industry: "Oil & Gas",
      applications: ["Refineries", "Petrochemical plants", "Sour gas service", "Wellhead equipment"],
    },
    {
      industry: "Pulp & Paper",
      applications: ["Bleaching equipment", "Digesters", "Washers", "Chemical recovery"],
    },
    {
      industry: "Desalination",
      applications: ["Seawater intake", "Brine handling", "Heat exchangers", "Piping systems"],
    },
    {
      industry: "Power Generation",
      applications: ["Cooling water systems", "Flue gas desulfurization", "Scrubber systems", "Condensers"],
    },
  ]

  const standards = [
    "ASME B16.5 (NPS 1/2 to 24)",
    "ASME B16.47 Series A & B (NPS 26 to 60)",
    "ASTM A182 F51, F53, F55, F60",
    "ASTM A240 (Plate specifications)",
    "NACE MR0175/ISO 15156",
    "DIN 2527, 2566, 2573, 2576",
    "EN 1092-1",
    "BS 4504",
    "JIS B2220",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Duplex & Super Duplex Steel Flanges</h1>
            <p className="text-xl mb-8 text-blue-100">
              High-performance duplex and super duplex steel flanges with superior corrosion resistance and strength.
              Ideal for marine, chemical, and offshore applications.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="mr-2 h-5 w-5" />
                <Link href="/contact">Request Quote</Link>
                
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-blue-900 hover:bg-white hover:text-blue-900"
                asChild
              >
                <a href="/dhanvika_global_catalog.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Catalog
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="grades">Grades</TabsTrigger>
            <TabsTrigger value="types">Types</TabsTrigger>
            <TabsTrigger value="advantages">Advantages</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="technical">Technical Data</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Product Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Dhanvika Global specializes in manufacturing high-performance duplex and super duplex steel flanges
                    that combine the best properties of austenitic and ferritic stainless steels. These flanges offer
                    superior corrosion resistance and mechanical strength.
                  </p>
                  <p>
                    Our duplex steel flanges are engineered for the most demanding applications in marine, chemical, and
                    offshore environments where standard stainless steels may not provide adequate performance.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Superior corrosion resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      High strength-to-weight ratio
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Excellent chloride resistance
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      PREN values up to 42+
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      NACE MR0175 compliant grades
                    </li>
                    <li className="flex items-center">
                      <Badge variant="secondary" className="mr-2">
                        ✓
                      </Badge>
                      Multiple flange configurations
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Size Range & Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Size Range</h4>
                    <p>NPS 1/2" to 60" (DN15 to DN1500)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Pressure Class</h4>
                    <p>150# to 2500# (PN6 to PN420)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Face Type</h4>
                    <p>RF, FF, RTJ, Groove & Tongue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="grades" className="space-y-6">
            <div className="grid gap-6">
              {grades.map((grade, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900 flex items-center gap-2">
                      {grade.grade}
                      <Badge variant="outline">PREN: {grade.pren}</Badge>
                    </CardTitle>
                    <CardDescription>{grade.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Applications</h4>
                        <p className="text-sm text-gray-600">{grade.applications}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Corrosion Resistance</h4>
                        <p className="text-sm text-gray-600">{grade.corrosionResistance}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="types" className="space-y-6">
            <div className="grid gap-6">
              {flangeTypes.map((type, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{type.type}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <h4 className="font-semibold mb-2">Typical Applications</h4>
                      <p className="text-sm text-gray-600">{type.applications}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="advantages" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {advantages.map((advantage, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{advantage.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{advantage.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {applications.map((app, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-blue-900">{app.industry}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {app.applications.map((application, appIndex) => (
                        <li key={appIndex} className="flex items-center">
                          <Badge variant="outline" className="mr-2">
                            •
                          </Badge>
                          {application}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="technical" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Standards & Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {standards.map((standard, index) => (
                      <div key={index} className="flex items-center">
                        <Badge variant="outline" className="mr-2">
                          ✓
                        </Badge>
                        {standard}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>PREN Comparison Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600 mb-4">
                      Pitting Resistance Equivalent Number (PREN) = %Cr + 3.3(%Mo) + 16(%N)
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>S31803 (Lean Duplex)</span>
                          <Badge variant="outline">PREN: 32</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>S32205 (2205)</span>
                          <Badge variant="outline">PREN: 35</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>S32550</span>
                          <Badge variant="outline">PREN: 38</Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>S32750 (2507)</span>
                          <Badge variant="outline">PREN: 42</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>S32760 (Zeron 100)</span>
                          <Badge variant="outline">PREN: 42+</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-blue-900">
                Need Duplex Steel Flanges for Demanding Applications?
              </h2>
              <p className="text-blue-700 max-w-2xl mx-auto">
                Get expert consultation for your duplex and super duplex steel flange requirements. Our technical team
                can help you select the optimal grade for your specific environment.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700">
                  <Phone className="mr-2 h-5 w-5" />
                  <Link href="/contact">Request Quote</Link>
                  
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  <Calculator className="mr-2 h-5 w-5" />
                  <Link href="/metal-calculator">Weight Calculator</Link>
                  
                </Button>
                
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
