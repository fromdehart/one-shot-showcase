import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface VideoModalProps {
  projectName: string;
  embedCode: string;
  onClose: () => void;
}

export function VideoModal({ projectName, embedCode, onClose }: VideoModalProps) {
  return (
    <Dialog open={true} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-w-3xl bg-white rounded-2xl p-6 border border-gray-200">
        <DialogTitle className="text-gray-900 font-bold text-xl mb-4">{projectName}</DialogTitle>
        <div
          className="aspect-video w-full overflow-hidden rounded-lg [&_iframe]:w-full [&_iframe]:h-full"
          dangerouslySetInnerHTML={{ __html: embedCode }}
        />
      </DialogContent>
    </Dialog>
  );
}
