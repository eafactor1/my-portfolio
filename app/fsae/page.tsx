// app/fsae/page.tsx  →  route: /fsae
import { CaseStudyLayout, Block, Bullets, SpecStrip, ToolTags, Gallery, PhotoSlot } from "@/app/components/ui";

export const metadata = {
  title: "WPI Formula SAE — Elijah Akpan",
  description: "Leading 10+ team members across vehicle dynamics and propulsion for two powerful FSAE racecars.",
};

export default function Page() {
  return (
    <CaseStudyLayout
      eyebrow="Performance Lead"
      title="WPI Formula SAE"
      role="Chief Engineer/Performance Lead"
      loc="Worcester, MA"
      dates="Aug 2024 – Present"
      intro="Leading 10+ team members across vehicle dynamics and propulsion for two powerful FSAE racecars."
    >
      <div className="pt-2">
        <SpecStrip
          items={[
            ["Vehicle Name", "EV26"],
            ["Peak Power", "230 hp"],
            ["0-60", "3.2 seconds"],
            ["Cost of Vehicle", "$110,000"],
          ]}
        />
      </div>

      <Block title=" Battery Segment Protection Box">
        <div className="grid gap-8 md:grid-cols-2">
          <Bullets
            points={[
              "Our lithium ion battery segments used to be unprotected with no way of safely transporting them before the storage box was created. This posed a deadly risk if any of the segments were damaged because lithium ion fires cannot be extinguished.",
              "I came up with the idea of a protection storage box for the battery segments, thus I led the development of the enclosure with a $1000 budget to protect, cool, and simultaneously charge a total of 8 highly explosive lithium ion segments that generate a combined 400 volts.",
              "Designed the storage box in Solidworks. I used FEA simulations to determine material choice and material thicknesses.",
              "The PETG rails which constrain the segments were 3D printed out of PETG while the enclosure was machined polycarbonate.",
              "Bus bar charging, NDR power supply, and a PCB was implemented into the protection box to allow safe charging of segments while in the box.",
            ]}
          />
          <a
            href="/ISP.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group block self-start rounded-lg border border-zinc-800 transition-colors hover:border-[#ff5a1f]"
          >
            <iframe
              src="/ISP.pdf#toolbar=0&view=FitH"
              title="FSAE report preview"
              className="pointer-events-none aspect-[4/3] w-full rounded-t-lg"
            />
            <div className="flex items-center justify-between px-4 py-3 font-mono text-xs uppercase tracking-widest text-zinc-300 group-hover:text-[#ff5a1f]">
              <span>View full report</span>
              <span>PDF ↗</span>
            </div>
          </a>
        </div>
      </Block>

      <Block title="EV27's suspension system">
        <div className="grid gap-8 md:grid-cols-2">
          <Bullets
            points={[
              "Given my background in vehicle engineering, I was tasked to create the optimal suspension layout for a push/pull configured high performance suspension for the new racecar my team is building.",
              "Designed the suspension layout in OptimumKinematics, using techniques such as optimization and hand calculations to get the suspension layout to meet target motion ratio, roll/pitch gradient, and heave motions.",
              "Designed suspension components such as uprights, rockers, and a-arms in SolidWorks.",
              "Highly detailed FEA was ran on every component. Firstly, a free body diagram was drawn to understand where the forces occur and the constraints. Force were calculated using a custom made MATLAB script that uses data gained from IMU sensors to calculate the accurate forces and their directions of each component.",
            ]}
          />
          <a
            href="/suspensionisp.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group block self-start rounded-lg border border-zinc-800 transition-colors hover:border-[#ff5a1f]"
          >
            <iframe
              src="/suspensionisp.pdf#toolbar=0&view=FitH"
              title="FSAE suspension report"
              className="pointer-events-none aspect-[4/3] w-full rounded-t-lg"
            />
            <div className="flex items-center justify-between px-4 py-3 font-mono text-xs uppercase tracking-widest text-zinc-300 group-hover:text-[#ff5a1f]">
              <span>View full report</span>
              <span>PDF ↗</span>
            </div>
          </a>
        </div>
      </Block>

      <Block title="Yamaha WR450F Digital Twin">
        <div className="grid gap-8 md:grid-cols-2">
          <Bullets
            points={[
              "For our new combustion car named IC26, we are utilizing a 2021 Yamaha WR450F engine. We choose this engine because some of our previous IC competition cars utilized a WR450F, so we have real dyno data on the engine as well as past reports on it. Currently, we are building a digital twin of the engine package to simulate tunes for maximum power under the rule set.",
              "Building digital twin of engine using GT-Suite/GT-Power, using manufacturer's engine data, past dynamometer data, and fundamental thermodynamics calculations to digitally replicate the WR450F.",
              "Simulated the model at various different ignition angles to get closer to Maximum Brake Torque",
              "Simulated the model at various different pulse widths to achieve higher bottom end torque.",
              "Implemented Garrett MGT12 turbocharger into model using compressor maps, achieving 13.4 more horsepower even with FSAE intake restrictor requirements.",
              "Currently learning Ansys fluent CFD to simulate intake air-flow",
            ]}
          />
          <div className="flex flex-col gap-6">
            <figure className="overflow-hidden rounded-lg border border-zinc-800 bg-white">
              <img src="/digitaltwin.jpg" alt="WR450F GT" className="w-full object-cover" />
              <figcaption className="border-t border-zinc-800 bg-zinc-950 px-4 py-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
                WR450F Digital Twin
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-lg border border-zinc-800 bg-white">
              <img src="/wr450f.png" alt="WR450F engine package" className="w-full object-cover" />
              <figcaption className="border-t border-zinc-800 bg-zinc-950 px-4 py-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
                WR450F Engine CAD
              </figcaption>
            </figure>
          </div>
          </div>
      </Block>

      <Block title="Tools">
        <ToolTags
          items={[
            "SolidWorks",
            "MATLAB / Simulink",
            "VI-CarRealTime",
            "OptimumKinematics",
            "OptimumDynamics",
            "MasterCAM",
            "Haas CNC",
          ]}
        />
      </Block>

      <Block title="Gallery">
        {/* Add files to /public and swap these placeholders for <img> tags. */}
        <Gallery slots={["meinmarg.jpeg", "ev1.jpeg", "max.jpeg"]} />
      </Block>
    </CaseStudyLayout>
  );
}
