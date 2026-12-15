import { useEffect, useRef, useState } from "react";

interface FallbackImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
}

const FallbackImage = ({ src, alt, fallback = "/placeholder.svg", className, fetchPriority, ...props }: FallbackImageProps) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
    setLoaded(Boolean(imageRef.current?.complete && imageRef.current?.naturalWidth));
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallback);
    }
  };

  return (
    <span className={`relative block stone-loading ${className || ""}`}>
      {!loaded && <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center"><span className="rounded-full bg-card/80 px-3 py-1 text-[10px] tracking-widest text-primary">BS MARBLE</span></span>}
    <img
      ref={imageRef}
      src={imgSrc || fallback}
      alt={alt}
      className={`h-full w-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      onError={handleError}
      onLoad={() => setLoaded(true)}
      loading="lazy"
      decoding="async"
      {...(fetchPriority ? { fetchpriority: fetchPriority } : {})}
      {...props}
    />
    </span>
  );
};

export default FallbackImage;
