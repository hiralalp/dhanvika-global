import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Factory, Plane, Building, Zap, Ship, Wrench, Users, Globe, Beaker, Hammer, Truck, Heart } from "lucide-react"

export default function IndustriesPage() {
  const industries = [
    {
      title: "Oil & Gas Industry",
      icon: Factory,
      description:
        "Dhanvika Global supplies pipes, flanges, and fittings for oil refineries, offshore rigs, and petrochemical plants, where corrosion resistance and high-pressure tolerance are critical. Our products meet stringent API and ASME standards.",
      image: "/industries/oilandgas.jpg?height=300&width=400",
      applications: [
        "Offshore drilling platforms",
        "Oil refineries and processing plants",
        "Pipeline systems",
        "Petrochemical complexes",
        "Gas processing facilities",
      ],
      materials: ["Duplex Steel", "Super Duplex", "Inconel", "Hastelloy", "Monel"],
    },
    {
      title: "Petrochemical & Chemical Processing",
      icon: Beaker,
      description:
        "Our corrosion-resistant alloys are essential for chemical plants, fertilizer manufacturing, and petrochemical complexes where aggressive chemicals and high temperatures demand superior material performance.",
      image: "/industries/petrochemical.jpeg?height=300&width=400",
      applications: [
        "Chemical processing equipment",
        "Fertilizer plants",
        "Pharmaceutical manufacturing",
        "Specialty chemical production",
        "Catalyst handling systems",
      ],
      materials: ["Hastelloy", "Inconel", "Alloy 20", "SMO 254", "Titanium"],
    },
    {
      title: "Power Generation",
      icon: Zap,
      description:
        "We supply boiler tubes, alloy steel pipes, and high-temperature components for thermal power plants, nuclear facilities, and renewable energy projects that can withstand extreme conditions.",
      image: "/industries/powergeneration.jpg?height=300&width=400",
      applications: [
        "Thermal power plants",
        "Nuclear power facilities",
        "Solar thermal systems",
        "Geothermal plants",
        "Biomass power generation",
      ],
      materials: ["Alloy Steel", "Stainless Steel", "Inconel", "Incoloy", "Chrome Moly"],
    },
    {
      title: "Aerospace & Defense",
      icon: Plane,
      description:
        "High-precision components and specialty alloys for aircraft manufacturing, defense equipment, and space applications where reliability and performance are paramount.",
      image: "/industries/DefenceAero_Banner_Desktop.jpg?height=300&width=400",
      applications: [
        "Aircraft engine components",
        "Structural aerospace parts",
        "Defense equipment",
        "Satellite components",
        "Rocket propulsion systems",
      ],
      materials: ["Titanium", "Inconel", "Hastelloy", "Super Duplex", "Specialty Alloys"],
    },
    {
      title: "Construction & Infrastructure",
      icon: Building,
      description:
        "Structural steel plates, fasteners, and pipes for building infrastructure, skyscrapers, bridges, and cement industry equipment that require strength and durability.",
      image: "/industries/infrastructure_construction.jpg?height=300&width=400",
      applications: [
        "High-rise buildings",
        "Bridge construction",
        "Infrastructure projects",
        "Cement plants",
        "Mining equipment",
      ],
      materials: ["Carbon Steel", "Stainless Steel", "Alloy Steel", "Weathering Steel"],
    },
    {
      title: "Marine & Shipbuilding",
      icon: Ship,
      description:
        "Corrosion-resistant materials for shipbuilding, offshore platforms, and desalination plants due to superior seawater corrosion resistance and marine environment durability.",
      image: "/industries/shipbuild.jpeg?height=300&width=400",
      applications: [
        "Ship hulls and structures",
        "Offshore platforms",
        "Desalination plants",
        "Marine propulsion systems",
        "Subsea equipment",
      ],
      materials: ["Duplex Steel", "Super Duplex", "Copper Nickel", "Titanium", "Monel"],
    },
    {
      title: "Food & Dairy Processing",
      icon: Users,
      description:
        "Hygienic stainless steel dairy fittings and tubes for food processing plants and breweries where cleanliness and food safety are paramount requirements.",
      image: "/industries/foodplant.jpg?height=300&width=400",
      applications: [
        "Food processing equipment",
        "Dairy processing plants",
        "Beverage production",
        "Brewery systems",
        "Packaging machinery",
      ],
      materials: ["SS 304/304L", "SS 316/316L", "Sanitary Grade Steel"],
    },
    {
      title: "Pharmaceutical & Biotech",
      icon: Heart,
      description:
        "High-purity stainless steel components and sanitary fittings used in drug manufacturing facilities where contamination control is critical.",
      image: "/industries/pharmaceutical-reactor.jpg?height=300&width=400",
      applications: [
        "Drug manufacturing equipment",
        "Biotech processing systems",
        "Clean room facilities",
        "Laboratory equipment",
        "Medical device manufacturing",
      ],
      materials: ["SS 316L", "SS 321", "Electropolished Steel", "High Purity Alloys"],
    },
    {
      title: "Pulp & Paper Industry",
      icon: Globe,
      description:
        "Corrosion-resistant components for paper manufacturing processes, including stainless steel rolls and pipes that resist chemicals used in pulp processing.",
      image: "/industries/papermill.jpg?height=300&width=400",
      applications: [
        "Paper manufacturing equipment",
        "Pulp processing systems",
        "Bleaching equipment",
        "Chemical recovery systems",
        "Water treatment systems",
      ],
      materials: ["Duplex Steel", "Super Duplex", "Hastelloy", "Inconel"],
    },
    {
      title: "Cement & Mining Industry",
      icon: Hammer,
      description:
        "Wear-resistant plates, alloy castings, and heavy-duty components for cement plants and mining operations that withstand abrasive conditions.",
      image: "/industries/cement-plant1.jpg?height=300&width=400",
      applications: [
        "Cement manufacturing equipment",
        "Mining machinery",
        "Crushing equipment",
        "Conveyor systems",
        "Material handling equipment",
      ],
      materials: ["Wear Resistant Steel", "Alloy Steel", "Hardox Steel", "Manganese Steel"],
    },
    {
      title: "Automotive Industry",
      icon: Truck,
      description:
        "Precision components and specialty materials for automotive manufacturing, including exhaust systems, engine components, and structural parts.",
      image: "/industries/automobile.jpg?height=300&width=400",
      applications: [
        "Exhaust systems",
        "Engine components",
        "Structural automotive parts",
        "Fuel systems",
        "Emission control systems",
      ],
      materials: ["Stainless Steel", "Alloy Steel", "High Strength Steel", "Specialty Grades"],
    },
    {
      title: "Water Treatment & Desalination",
      icon: Wrench,
      description:
        "Corrosion-resistant materials for water treatment plants, desalination facilities, and wastewater processing systems that handle aggressive water conditions.",
      image: "/industries/watertreatment.jpg?height=300&width=400",
      applications: [
        "Desalination plants",
        "Water treatment facilities",
        "Wastewater processing",
        "Reverse osmosis systems",
        "Chemical dosing systems",
      ],
      materials: ["Duplex Steel", "Super Duplex", "Titanium", "Hastelloy", "SMO 254"],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Industries We Serve</h1>
            <p className="text-xl text-blue-100">
              Our cutting-edge products are revolutionizing multiple industries by providing reliable, high-quality
              components for critical applications across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Serving Diverse Industries Worldwide</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              With over 30 years of experience, Dhanvika Global has established itself as a trusted supplier across
              multiple industries, understanding the unique requirements and challenges of each sector.
            </p>
          </div>

          <div className="space-y-16">
            {industries.map((industry, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                      <industry.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">{industry.title}</h3>
                  </div>

                  <p className="text-gray-700 mb-6 text-lg leading-relaxed">{industry.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-lg mb-3">Key Applications:</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {industry.applications.map((app, appIndex) => (
                        <li key={appIndex} className="flex items-center text-gray-600">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          {app}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-lg mb-3">Materials Supplied:</h4>
                    <div className="flex flex-wrap gap-2">
                      {industry.materials.map((material, matIndex) => (
                        <span
                          key={matIndex}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {material}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <Image
                    src={industry.image || "/placeholder.svg"}
                    alt={industry.title}
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg w-full h-80 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Your Industry, Our Expertise</h2>
          <p className="text-xl mb-8 text-blue-100">
            No matter your industry, Dhanvika Global has the expertise and products to meet your needs. Contact us to
            discuss how we can support your project.
          </p>
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            Discuss Your Requirements
          </Button>
        </div>
      </section>
    </div>
  )
}
