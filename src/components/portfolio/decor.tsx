import { cn } from "@/lib/utils";

export function Sprout({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("inline-block", className)}>
      <path
        d="M16 29V15"
        className="stroke-forest"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M16 18C16 11 10 7 4 8c-.5 6.500 4 11 12 10z" className="fill-sage" />
      <path d="M16 15c0-6.500 5.500-10.500 12-10 .5 6.500-5 11-12 10z" className="fill-peach" />
    </svg>
  );
}

export function Wave({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("block h-10 w-full sm:h-16", flip && "rotate-180", className)}
    >
      <path
        fill="currentColor"
        d="M0,44 C180,82 380,6 640,30 C900,54 1120,78 1440,26 L1440,81 L0,81 Z"
      />
    </svg>
  );
}

export function Blob({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M46.500,-58.100C59.300,-48.300,68,-32.500,71.400,-15.500C74.800,1.500,72.900,19.700,64.300,34.100C55.700,48.500,40.400,59.100,23.500,65.400C6.600,71.700,-11.900,73.700,-28.300,68.100C-44.700,62.500,-59,49.300,-67,33.100C-75,16.900,-76.700,-2.300,-71.100,-18.900C-65.500,-35.500,-52.600,-49.500,-37.900,-58.800C-23.200,-68.100,-6.600,-72.700,9,-71.100C24.600,-69.500,33.700,-67.900,46.500,-58.100Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

function Flower({
  x,
  y,
  r,
  petalClass,
}: {
  x: number;
  y: number;
  r: number;
  petalClass: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy={-r}
          rx={r * 0.55}
          ry={r}
          transform={`rotate(${a})`}
          className={petalClass}
        />
      ))}
      <circle r={r * 0.55} className="fill-background" />
      <circle r={r * 0.32} className="fill-forest" />
    </g>
  );
}

function Leaf({ d, className }: { d: string; className: string }) {
  return <path d={d} className={className} />;
}

/** A small garden, nodding to Kindgarden World. */
export function GardenIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 420" role="img" aria-label="Kuvitus: pieni puutarha" className={className}>
      <path
        className="fill-peach/25"
        d="M214,28c62,-6 124,28 152,84c28,56 22,134 -18,186c-40,52 -114,78 -182,70c-68,-8 -130,-50 -150,-112c-20,-62 2,-144 50,-188c40,-36 96,-36 148,-40z"
      />
      <circle cx="318" cy="104" r="34" className="fill-peach/70" />
      <path
        className="fill-sage/50"
        d="M36,316c60,-34 128,-40 190,-22c56,16 110,12 160,-12c-8,60 -66,104 -148,108c-90,4 -176,-22 -202,-74z"
      />
      <g className="stroke-forest" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M130,330c-4,-50 2,-96 12,-138" />
        <path d="M212,340c2,-70 -4,-130 -8,-196" />
        <path d="M292,326c4,-36 -2,-70 -10,-100" />
        <path d="M356,318c-2,-18 -1,-34 2,-50" />
        <path d="M70,322c2,-16 1,-30 -2,-44" />
      </g>
      <Leaf className="fill-sage" d="M132,286c-22,-2 -40,-16 -44,-38c22,-2 42,12 44,38z" />
      <Leaf className="fill-forest/70" d="M136,252c18,-8 30,-26 28,-46c-20,6 -32,24 -28,46z" />
      <Leaf className="fill-sage" d="M210,270c24,-2 44,-20 46,-44c-24,0 -44,18 -46,44z" />
      <Leaf className="fill-forest/70" d="M208,226c-22,-4 -38,-22 -38,-44c22,2 38,20 38,44z" />
      <Leaf className="fill-sage" d="M290,282c-18,-4 -30,-18 -30,-36c18,2 30,16 30,36z" />
      <Leaf className="fill-sage" d="M358,290c14,-2 24,-14 24,-28c-14,2 -24,12 -24,28z" />
      <Leaf className="fill-peach" d="M356,270c-14,-2 -24,-14 -22,-28c14,2 24,14 22,28z" />
      <Leaf className="fill-sage" d="M68,296c-14,-2 -24,-12 -24,-26c14,0 24,12 24,26z" />
      <Leaf className="fill-peach" d="M68,280c12,-4 20,-16 18,-28c-12,4 -20,14 -18,28z" />
      <Flower x={143} y={186} r={20} petalClass="fill-peach" />
      <Flower x={204} y={136} r={26} petalClass="fill-sage" />
      <Flower x={281} y={220} r={18} petalClass="fill-peach" />
      <g className="fill-forest/50">
        <circle cx="96" cy="120" r="4" />
        <circle cx="120" cy="92" r="2.500" />
        <circle cx="330" cy="190" r="3" />
        <circle cx="262" cy="74" r="3" />
      </g>
    </svg>
  );
}

export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12 .5a11.500 11.500 0 0 0-3.640 22.410c.580.100.790-.250.790-.560v-2.150c-3.200.700-3.880-1.360-3.880-1.360-.520-1.330-1.280-1.690-1.280-1.690-1.050-.720.080-.700.080-.700 1.160.080 1.770 1.190 1.770 1.190 1.030 1.760 2.700 1.250 3.360.960.100-.750.400-1.250.730-1.540-2.550-.290-5.240-1.280-5.240-5.680 0-1.250.450-2.280 1.180-3.080-.120-.290-.510-1.460.110-3.040 0 0 .970-.310 3.160 1.180a10.900 10.900 0 0 1 5.760 0c2.190-1.490 3.160-1.180 3.160-1.180.620 1.580.230 2.750.110 3.040.740.800 1.180 1.830 1.180 3.080 0 4.410-2.690 5.380-5.260 5.670.410.360.780 1.060.780 2.140v3.170c0 .310.210.670.800.560A11.500 11.500 0 0 0 12 .5z" />
    </svg>
  );
}

export function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M4.980 3.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM3 9.750h4v11H3v-11zm6.500 0h3.830v1.500h.050c.530-1 1.840-1.800 3.620-1.800 3.870 0 4.500 2.400 4.500 5.600v5.700h-4v-5.050c0-1.200-.020-2.750-1.700-2.750s-1.950 1.300-1.950 2.660v5.140h-4v-11z" />
    </svg>
  );
}
