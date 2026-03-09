import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface VideoModalProps {
  projectName: string;
  embedCode: string;
  onClose: () => void;
}

export function VideoModal({ projectName, embedCode, onClose }: VideoModalProps) {
  return (
    <Dialog open={true} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-w-3xl bg-gray-900 rounded-2xl p-6">
        <DialogTitle className="text-white font-bold text-xl mb-4">{projectName}</DialogTitle>
        <div
          className="aspect-video w-full overflow-hidden rounded-lg [&_iframe]:w-full [&_iframe]:h-full"
          dangerouslySetInnerHTML={{ __html: embedCode }}
        />
      </DialogContent>
    </Dialog>
  );
}
