import type { CSSProperties } from "react";

/**
 * A decorative dot grid that drifts behind the page as it scrolls.
 *
 * The plane is `fixed`, so it does not move on its own; translating it upward
 * makes it travel *with* the content but far more slowly than it, which is what
 * reads as distance. A regular texture is what makes that legible — against a
 * flat background there is nothing for the eye to measure the drift by.
 *
 * This started out as three planes: the grid plus two soft colour fields mixed
 * from `--secondary` and `--primary`. The fields were dropped when the same
 * alpha that sat quietly over the beige ground read as a bright smudge over
 * near-black — in dark mode `--secondary` is a light tan.
 *
 * With the "ink & signal" palette the fields are back in both themes: an
 * indigo wash top-left and a lime one top-right, each on its own plane so they
 * drift at different depths. Their opacity is `--backdrop-warmth` (0.1 light,
 * 0.14 dark), so the theme still decides rather than the component. Over the
 * ink ground these are cool, saturated hues mixed at low alpha, which read as
 * light rather than as the smudge the old tan field made.
 *
 * All of the motion lives in `.parallax-plane` in `globals.css`, behind a
 * reduced-motion guard and an `@supports` test. With the animation suppressed
 * this is a static, very low-contrast texture.
 */
export function ParallaxBackdrop() {
  return (
    <div className="parallax-backdrop" aria-hidden="true">
      <div
        className="parallax-plane"
        style={
          {
            "--parallax-y": "-40px",
            backgroundImage:
              "radial-gradient(circle, color-mix(in srgb, var(--muted) 38%, transparent) 1px, transparent 1.5px)",
            backgroundSize: "34px 34px",
            maskImage:
              "radial-gradient(ellipse 85% 55% at 50% 22%, #000 0%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 55% at 50% 22%, #000 0%, transparent 100%)",
            opacity: 0.5,
          } as CSSProperties
        }
      />

      {/*
        Colour fields. `--parallax-opacity` has to be set as well as the base
        `opacity`: the `parallax-depth` keyframes animate opacity toward that
        variable, so leaving it unset would let a field fade up to 1. Setting
        both to the same token makes the animation a no-op on this axis.
      */}
      <div
        className="parallax-plane"
        style={
          {
            "--parallax-y": "-95px",
            "--parallax-x": "18px",
            "--parallax-opacity": "var(--backdrop-warmth, 0)",
            opacity: "var(--backdrop-warmth, 0)",
            backgroundImage:
              "radial-gradient(circle at 12% 14%, color-mix(in srgb, var(--primary) 80%, transparent) 0%, transparent 50%)",
          } as CSSProperties
        }
      />
      <div
        className="parallax-plane"
        style={
          {
            "--parallax-y": "-150px",
            "--parallax-x": "-24px",
            "--parallax-opacity": "var(--backdrop-warmth, 0)",
            opacity: "var(--backdrop-warmth, 0)",
            backgroundImage:
              "radial-gradient(circle at 88% 8%, color-mix(in srgb, var(--secondary) 70%, transparent) 0%, transparent 42%)",
          } as CSSProperties
        }
      />
    </div>
  );
}
