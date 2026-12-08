<script lang="ts" module>
  function circleSubpath(cx: number, cy: number, r: number): string {
    const x1 = (cx + r).toFixed(2);
    const x2 = (cx - r).toFixed(2);
    const y = cy.toFixed(2);
    const rad = r.toFixed(2);
    return `M${x1} ${y}A${rad} ${rad} 0 1 0 ${x2} ${y}A${rad} ${rad} 0 1 0 ${x1} ${y}Z`;
  }

  function buildGearPath(): string {
    const cx = 100;
    const cy = 100;
    const teeth = 16;
    const rOuter = 96;
    const rRoot = 80;
    const boreR = 46;
    const holeRingR = 63;
    const holeR = 5.5;
    const step = (Math.PI * 2) / teeth;
    const halfBase = step * 0.25;
    const halfTip = step * 0.16;

    const pt = (r: number, angle: number) =>
      `${(cx + r * Math.cos(angle)).toFixed(2)} ${(cy + r * Math.sin(angle)).toFixed(2)}`;

    const outerCommands: string[] = [];
    for (let i = 0; i < teeth; i++) {
      const center = i * step - Math.PI / 2;
      const p1 = pt(rRoot, center - halfBase);
      const p2 = pt(rOuter, center - halfTip);
      const p3 = pt(rOuter, center + halfTip);
      const p4 = pt(rRoot, center + halfBase);
      outerCommands.push(i === 0 ? `M${p1}` : `L${p1}`);
      outerCommands.push(`L${p2}`, `L${p3}`, `L${p4}`);
    }
    outerCommands.push('Z');

    const bore = circleSubpath(cx, cy, boreR);
    const holes = Array.from({ length: 5 }, (_, k) => {
      const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
      return circleSubpath(cx + holeRingR * Math.cos(a), cy + holeRingR * Math.sin(a), holeR);
    });

    return `${outerCommands.join('')}${bore}${holes.join('')}`;
  }

  const gearPath = buildGearPath();
</script>

<script lang="ts">
  let { class: className = '' }: { class?: string } = $props();
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 200 200"
  fill="currentColor"
  aria-hidden="true"
  focusable="false"
  class={className}
>
  <path d={gearPath} fill-rule="evenodd" />
</svg>
