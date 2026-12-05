import { useState } from "react";
import { ArrowDown, ArrowUp, Clapperboard, Pencil, RefreshCw, Trash2 } from "lucide-react";
import type { Scene } from "@/lib/services/story.functions";

export interface SceneActions {
  onMove: (id: string, direction: -1 | 1) => void;
  onDelete: (id: string) => void;
  onNewImage: (id: string) => void;
  onEdit: (id: string, changes: { narration: string; imagePrompt: string }) => void;
  onGenerateClip: (id: string) => void;
  onRemoveClip: (id: string) => void;
}

interface Props extends SceneActions {
  scene: Scene;
  isFirst: boolean;
  isLast: boolean;
  canDelete: boolean;
  imageReady: boolean;
  clipUrl?: string;
  clipBusy: boolean;
  anyClipBusy: boolean;
  clipError?: string;
}

const button =
  "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed";
const field =
  "w-full rounded-lg bg-black/30 border border-white/10 p-2 text-sm text-foreground focus:outline-none focus:border-[oklch(0.78_0.18_230/0.6)]";

export function SceneControls(props: Props) {
  const { scene } = props;
  const id = scene.id!;
  const [editing, setEditing] = useState(false);
  const [narration, setNarration] = useState(scene.narration);
  const [imagePrompt, setImagePrompt] = useState(scene.imagePrompt);

  return (
    <div className="mt-2 space-y-2">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} disabled={props.isFirst} onClick={() => props.onMove(id, -1)} aria-label="Move scene up">
          <ArrowUp className="h-3 w-3" />
        </button>
        <button type="button" className={button} disabled={props.isLast} onClick={() => props.onMove(id, 1)} aria-label="Move scene down">
          <ArrowDown className="h-3 w-3" />
        </button>
        <button
          type="button"
          className={button}
          onClick={() => {
            setNarration(scene.narration);
            setImagePrompt(scene.imagePrompt);
            setEditing((value) => !value);
          }}
        >
          <Pencil className="h-3 w-3" /> Edit
        </button>
        <button type="button" className={button} onClick={() => props.onNewImage(id)}>
          <RefreshCw className="h-3 w-3" /> New image
        </button>
        <button type="button" className={button} disabled={!props.imageReady || props.anyClipBusy} onClick={() => props.onGenerateClip(id)}>
          <Clapperboard className="h-3 w-3" />
          {props.clipBusy ? "Making clip… (can take minutes)" : "Generate AI clip"}
        </button>
        <button type="button" className={button} disabled={!props.canDelete} onClick={() => props.onDelete(id)}>
          <Trash2 className="h-3 w-3" /> Delete
        </button>
      </div>

      {editing && (
        <div className="space-y-2">
          <label className="block text-xs text-muted-foreground">
            Narration
            <textarea className={field} rows={2} value={narration} onChange={(e) => setNarration(e.target.value)} />
          </label>
          <label className="block text-xs text-muted-foreground">
            Image prompt
            <textarea className={field} rows={3} value={imagePrompt} onChange={(e) => setImagePrompt(e.target.value)} />
          </label>
          <button
            type="button"
            className={button}
            disabled={imagePrompt.trim().length < 3}
            onClick={() => {
              props.onEdit(id, { narration, imagePrompt });
              setEditing(false);
            }}
          >
            Save changes
          </button>
        </div>
      )}

      {props.clipError && <p className="text-xs text-amber-300/90">{props.clipError}</p>}

      {props.clipUrl && (
        <div className="space-y-2">
          <video src={props.clipUrl} controls loop muted playsInline className="w-full rounded-xl border border-white/10" />
          <button type="button" className={button} onClick={() => props.onRemoveClip(id)}>
            Use animated image instead
          </button>
        </div>
      )}
    </div>
  );
}
