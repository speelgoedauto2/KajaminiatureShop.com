import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

type LightboxImageProps = {
  src: string;
  alt: string;
  className?: string;
  triggerClassName?: string;
};

export function LightboxImage({ src, alt, className, triggerClassName }: LightboxImageProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className={triggerClassName ?? "block w-full h-full cursor-zoom-in"}
          aria-label={`View ${alt} larger`}
        >
          <img src={src} alt={alt} className={className} />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-5xl p-3 bg-card border-primary/20">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <div className="rounded-md overflow-hidden border border-primary/15">
          <img src={src} alt={alt} className="w-full h-auto max-h-[85vh] object-contain bg-muted" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
