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
