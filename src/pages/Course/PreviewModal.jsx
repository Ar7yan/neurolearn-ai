import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

const PreviewModal = ({ open, onOpenChange, youtubeId, title }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0B1120] border-white/10 max-w-3xl p-0 overflow-hidden">
        <DialogTitle className="sr-only">{title} — Preview</DialogTitle>
        <div className="aspect-video w-full">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&autoplay=1`}
            title={`${title} preview`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="p-4">
          <p className="text-sm font-semibold text-white">{title}</p>
          <p className="text-xs text-slate-500">Course preview</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PreviewModal;