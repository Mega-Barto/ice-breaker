import {
  PARALLAX_BG,
  PARALLAX_BUILDINGS,
  PARALLAX_FAR,
  PARALLAX_FOREGROUND,
} from "../constants/assets";

const layers = [
  {
    modifier: "parallax-layer--sky",
    src: PARALLAX_BG,
    duration: "160s",
  },
  {
    modifier: "parallax-layer--far",
    src: PARALLAX_FAR,
    duration: "110s",
  },
  {
    modifier: "parallax-layer--mid",
    src: PARALLAX_BUILDINGS,
    duration: "68s",
  },
  {
    modifier: "parallax-layer--fore",
    src: PARALLAX_FOREGROUND,
    duration: "40s",
  },
];

export default function ParallaxBackground() {
  return (
    <div className="parallax" aria-hidden="true">
      {layers.map(({ modifier, src, duration }) => (
        <div
          key={modifier}
          className={`parallax-layer ${modifier}`}
          style={{
            backgroundImage: `url("${src}")`,
            ["--parallax-duration" as string]: duration,
          }}
        />
      ))}
      <div className="parallax-veil" />
      <div className="parallax-grain" />
    </div>
  );
}