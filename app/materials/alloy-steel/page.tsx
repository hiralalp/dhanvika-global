"use client"

import type React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const AlloySteelPage: React.FC = () => {
  return (
    <div className="container max-w-5xl py-12">
      <h1 className="scroll-m-20 pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0">
        Alloy Steel
      </h1>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        Alloy steel is a type of steel that contains alloying elements in addition to carbon and iron. These elements
        are added to improve the mechanical properties of the steel, such as strength, toughness, and resistance to
        corrosion.
      </p>

      <Separator className="my-4" />

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="grades">Available Grades</TabsTrigger>
          <TabsTrigger value="composition">Chemical Composition</TabsTrigger>
          <TabsTrigger value="mechanical">Mechanical Properties</TabsTrigger>
          <TabsTrigger value="physical">Physical Properties</TabsTrigger>
          <TabsTrigger value="corrosion">Corrosion Resistance</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="products">Available Products</TabsTrigger>
          <TabsTrigger value="standards">Standards Compliance</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Overview
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6">
            Alloy steels are engineered for enhanced performance in demanding applications. Their properties can be
            tailored by adjusting the alloy composition and heat treatment processes.
          </p>
        </TabsContent>
        <TabsContent value="grades">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Available Grades
          </h2>
          <ul className="list-disc pl-5">
            <li>P11</li>
            <li>P22</li>
            <li>P91</li>
            <li>P92</li>
          </ul>
        </TabsContent>
        <TabsContent value="composition">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Chemical Composition
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6">
            The chemical composition of alloy steel varies depending on the grade. Common alloying elements include
            chromium, nickel, molybdenum, and vanadium.
          </p>
          <Table>
            <TableCaption>Chemical Composition of Common Alloy Steels</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Grade</TableHead>
                <TableHead>Carbon (C)</TableHead>
                <TableHead>Manganese (Mn)</TableHead>
                <TableHead>Silicon (Si)</TableHead>
                <TableHead>Chromium (Cr)</TableHead>
                <TableHead>Molybdenum (Mo)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">P11</TableCell>
                <TableCell>0.05-0.15%</TableCell>
                <TableCell>0.30-0.60%</TableCell>
                <TableCell>0.50-1.00%</TableCell>
                <TableCell>1.00-1.50%</TableCell>
                <TableCell>0.40-0.65%</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">P22</TableCell>
                <TableCell>0.05-0.15%</TableCell>
                <TableCell>0.30-0.60%</TableCell>
                <TableCell>0.50% max</TableCell>
                <TableCell>2.00-2.50%</TableCell>
                <TableCell>0.87-1.13%</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">P91</TableCell>
                <TableCell>0.08-0.12%</TableCell>
                <TableCell>0.30-0.60%</TableCell>
                <TableCell>0.20-0.50%</TableCell>
                <TableCell>8.00-9.50%</TableCell>
                <TableCell>0.85-1.05%</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TabsContent>
        <TabsContent value="mechanical">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Mechanical Properties
          </h2>
          <ul className="list-disc pl-5">
            <li>Tensile Strength</li>
            <li>Yield Strength</li>
            <li>Elongation</li>
            <li>Hardness</li>
          </ul>
          <Table>
            <TableCaption>Mechanical Properties of Common Alloy Steels</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Grade</TableHead>
                <TableHead>Tensile Strength (MPa)</TableHead>
                <TableHead>Yield Strength (MPa)</TableHead>
                <TableHead>Elongation (%)</TableHead>
                <TableHead>Hardness (HB)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">P11</TableCell>
                <TableCell>415-585</TableCell>
                <TableCell>205</TableCell>
                <TableCell>22</TableCell>
                <TableCell>116-156</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">P22</TableCell>
                <TableCell>415-585</TableCell>
                <TableCell>205</TableCell>
                <TableCell>20</TableCell>
                <TableCell>116-156</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">P91</TableCell>
                <TableCell>620-850</TableCell>
                <TableCell>415</TableCell>
                <TableCell>20</TableCell>
                <TableCell>200-250</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TabsContent>
        <TabsContent value="physical">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Physical Properties
          </h2>
          <ul className="list-disc pl-5">
            <li>Density</li>
            <li>Melting Point</li>
            <li>Thermal Conductivity</li>
          </ul>
          <Table>
            <TableCaption>Physical Properties of Alloy Steel</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead>Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Density</TableCell>
                <TableCell>7.85 g/cm³</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Melting Point</TableCell>
                <TableCell>1420-1540 °C</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Thermal Conductivity</TableCell>
                <TableCell>26-48 W/mK</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TabsContent>
        <TabsContent value="corrosion">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Corrosion Resistance
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6">
            Alloy steel has good corrosion resistance, especially in high-temperature environments. The specific
            resistance depends on the grade and the alloying elements present.
          </p>
        </TabsContent>
        <TabsContent value="applications">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Applications
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6">
            Alloy steel is commonly used in power generation applications, such as boilers and turbines. It is also used
            in the aerospace industry, where its high strength and toughness are valuable.
          </p>
        </TabsContent>
        <TabsContent value="products">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Available Products
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6">
            Links to related product categories will be provided here.
          </p>
        </TabsContent>
        <TabsContent value="standards">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight transition-colors first:mt-0">
            Standards Compliance
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6">
            Alloy steel meets various standards, including ASTM, ASME, and international standards.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AlloySteelPage
