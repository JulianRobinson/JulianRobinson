// Loads images from /public. If a file isn't there yet, it falls back to the
// same path on your original live site so nothing looks broken while you migrate.
const LIVE = "https://julianrobinson.github.io/JulianRobinson/";

export default function Img({ src, alt = "", ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (!e.currentTarget.dataset.fallback) {
          e.currentTarget.dataset.fallback = "1";
          e.currentTarget.src = LIVE + src;
        }
      }}
      {...rest}
    />
  );
}
