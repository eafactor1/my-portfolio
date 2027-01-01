// app/polamer/page.tsx  →  route: /polamer
import { CaseStudyLayout, Block, Bullets, SpecStrip, ToolTags, PhotoSlot } from "@/app/components/ui";

export const metadata = {
  title: "Polamer Precision — Elijah Akpan",
  description: "Mechanical engineering intern programming CAM toolpaths and building machine simulations for aerospace engine components.",
};

export default function Page() {
  return (
    <CaseStudyLayout
      eyebrow="Internship"
      title="Polamer Precision"
      role="Mechanical Engineering Intern"
      loc="New Britain, CT"
      dates="May 2026 – Aug 2026"
      intro="Developed and optimized manufacturing processes for engine components used in 30000+ lbf thrust aerospace engines."
    >
      <div className="pt-2">
        <SpecStrip
          items={[
            ["Collisions Already Saved", "5"],
            ["Duration", "3 Months"],
            ["Industry", "Aerospace"],
          ]}
        />
      </div>

      <Block title="Vericut Machine Templates">
        <div className="grid gap-8 md:grid-cols-2">
          <Bullets
            points={[
              "Developed 8 VTL digital twin machines for Vericut allowing full machining simulation so engineers can have fast iteration of CAM programs and the ability to catch collisions and toolpath errors before real machining takes place.",
              "Reverse engineered the real Vertical Turning Lathes using SolidWorks, metrology, machine manuals, and manufacturer's factory layout models.",
              "Using Fanuc macros/G-code and CGTECH macros, I coded turret tool changing and RAM spindle tool changing.",
              "Built in automatic tool changing functions using C++ through CME-API visual studios plugin.",
              "8 Machines Done: Doosan PUMA V550 L/R, Hyundai LV800R, Hyundai LV1100R, Doosan Puma VTR 1216, Doosan Puma VTS 1214, Mazak Megaturn 900, and the Mazak Megaturn 1600",
              "Coded in dwell macros in order to achieve accurate run times",
              "Achieved near 1 to 1 accuracy across all machines"
            ]}
          />
          <iframe
          src="https://www.youtube.com/embed/zOzxPvPffyo"
          title="VTS1214 Vericut simulation"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full rounded-lg border border-zinc-800"
          />
        </div>
      </Block>

      <Block title="Machining/Manufacturing Processes">
        <div className="grid gap-8 md:grid-cols-2">
          <Bullets
            points={[
            "Programmed complex CAM toolpaths using MasterCAM for engine components in both turning and milling.",
            "Operated 5 Axis machines to create standard operating procedure for specific parts.",
            "Helped write g-code probing macro program to automate probing to improve precision, repeatability, and runtime.",
            "Created engineering drawings for machine operations using GD&T to specify target values for operators."
            ]}
        />
        </div>
      </Block>

      <Block title="Tools">
        <ToolTags items={["MasterCAM", "Vericut", "SolidWorks", "C++", "Python", "CNC Machining"]} />
      </Block>
    </CaseStudyLayout>
  );
}
