import { useEffect, useRef, useState } from "react";

interface FallbackImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
}

const FallbackImage = ({ src, alt, fallback = "/placeholder.svg", className, fetchPriority, loading, decoding = "async", onLoad, onError, ...props }: FallbackImageProps) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  // Sync when the src prop changes (e.g. navigating between products):
  // reset error/loaded so a previous broken image never sticks to the new one.
  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
    setLoaded(Boolean(imageRef.current?.complete && imageRef.current?.naturalWidth));
  }, [src]);

  const handleError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallback);
    } else {
      setLoaded(true);
    }
    onError?.(event);
  };

  const handleLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    setLoaded(true);
    onLoad?.(event);
  };

  return (
    <span className={`relative block overflow-hidden bg-secondary stone-loading ${className || ""}`}>
      {!loaded && (
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-secondary">
          <span className="animate-pulse text-[8px] font-medium tracking-[0.2em] text-muted-foreground/60">BS MARBLE</span>
        </span>
      )}
      <img
        ref={imageRef}
        src={imgSrc || fallback}
        alt={alt}
        className={`h-full w-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        onError={handleError}
        onLoad={handleLoad}
        loading={loading || "lazy"}
        decoding={decoding}
        {...(fetchPriority ? { fetchpriority: fetchPriority } : {})}
        {...props}
      />
    </span>
  );
};

export default FallbackImage;
