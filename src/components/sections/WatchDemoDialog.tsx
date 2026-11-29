"use client";

import { XIcon } from "lucide-react";
import { PlayIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export type WatchDemoDialogProps = {
  label?: string;
  videoSrc: string;
  poster?: string;
  title?: string;
  description?: string;
};

/**
 * "Watch Demo" trigger + shadcn Dialog containing a responsive video player.
 * The trigger uses the shared shadcn Button styles so it matches the hero CTA.
 */
export function WatchDemoDialog({
  label = "Watch Demo",
  videoSrc,
  poster,
  title = "Skylil Eco demo",
  description = "A short walkthrough of the resort and booking management system.",
}: WatchDemoDialogProps) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="brandOutline" size="cta" />}>
        <PlayIcon className="h-5 w-5" />
        {label}
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="z-[60] gap-0 overflow-hidden border-0 bg-forest p-0 ring-white/15 sm:max-w-4xl"
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">
          {description}
        </DialogDescription>

        <DialogClose
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute top-3 right-3 z-10 text-white hover:bg-white/15 hover:text-white"
            />
          }
        >
          <XIcon className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogClose>

        <video
          className="aspect-video w-full bg-black"
          src={videoSrc}
          poster={poster}
          controls
          autoPlay
          muted
          playsInline
        >
          Your browser does not support the video tag.
        </video>
      </DialogContent>
    </Dialog>
  );
}
