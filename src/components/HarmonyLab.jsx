import React from 'react'
import HarmonyCard from './HarmonyCard'

export default function HarmonyLab({
  harmonies,
  onCopy,
  copiedId,
  onMakeActive,
  onHoverHarmony,
  onLeaveHarmony
}) {
  if (!harmonies) return null

  return (
    <section className="harmonyLaboratorySection" id="harmony-lab" aria-label="Color Harmony Laboratory">
      <div className="sectionHeaderBlock">
        <div className="sectionTag">
          <span className="sectionTagPip" />
          <span>CHROMATIC RELATIONSHIPS</span>
        </div>
        <h2 className="sectionMainTitle">HARMONY LABORATORY</h2>
        <p className="sectionSubtitle">
          Seven precision harmony algorithms mapped across polar color space. Hover any card to inspect its geometric relationship directly on the color wheel.
        </p>
      </div>

      {/* Row 1: The Foundations (Complementary & Analogous) */}
      <div className="harmonyGridRow dualRow">
        <HarmonyCard
          type="complementary"
          colors={harmonies.complementary}
          onCopy={onCopy}
          copiedId={copiedId}
          onMakeActive={onMakeActive}
          onHoverHarmony={onHoverHarmony}
          onLeaveHarmony={onLeaveHarmony}
        />
        <HarmonyCard
          type="analogous"
          colors={harmonies.analogous}
          onCopy={onCopy}
          copiedId={copiedId}
          onMakeActive={onMakeActive}
          onHoverHarmony={onHoverHarmony}
          onLeaveHarmony={onLeaveHarmony}
        />
      </div>

      {/* Row 2: Triangular & Split (Triadic & Split Complementary) */}
      <div className="harmonyGridRow dualRow">
        <HarmonyCard
          type="triadic"
          colors={harmonies.triadic}
          onCopy={onCopy}
          copiedId={copiedId}
          onMakeActive={onMakeActive}
          onHoverHarmony={onHoverHarmony}
          onLeaveHarmony={onLeaveHarmony}
        />
        <HarmonyCard
          type="splitComplementary"
          colors={harmonies.splitComplementary}
          onCopy={onCopy}
          copiedId={copiedId}
          onMakeActive={onMakeActive}
          onHoverHarmony={onHoverHarmony}
          onLeaveHarmony={onLeaveHarmony}
        />
      </div>

      {/* Row 3: Four-Color Polygons (Square & Tetradic) */}
      <div className="harmonyGridRow dualRow">
        <HarmonyCard
          type="square"
          colors={harmonies.square}
          onCopy={onCopy}
          copiedId={copiedId}
          onMakeActive={onMakeActive}
          onHoverHarmony={onHoverHarmony}
          onLeaveHarmony={onLeaveHarmony}
        />
        <HarmonyCard
          type="tetradic"
          colors={harmonies.tetradic}
          onCopy={onCopy}
          copiedId={copiedId}
          onMakeActive={onMakeActive}
          onHoverHarmony={onHoverHarmony}
          onLeaveHarmony={onLeaveHarmony}
        />
      </div>

      {/* Row 4: Tonal Ladder (Monochromatic) */}
      <div className="harmonyGridRow singleRow">
        <HarmonyCard
          type="monochromatic"
          colors={harmonies.monochromatic}
          onCopy={onCopy}
          copiedId={copiedId}
          onMakeActive={onMakeActive}
          onHoverHarmony={onHoverHarmony}
          onLeaveHarmony={onLeaveHarmony}
        />
      </div>
    </section>
  )
}
