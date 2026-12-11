import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Gender } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * ALPHA's real measurements go here. Until the brand supplies them every cell
 * stays "To be confirmed" so no generic chart is shown as verified sizing.
 */
const sizeCharts: Record<Gender, { columns: string[]; rows: { size: string; values: string[] }[] }> = {
  men: {
    columns: ["Chest (cm)", "Waist (cm)", "Hip (cm)"],
    rows: ["S", "M", "L", "XL", "XXL"].map((size) => ({
      size,
      values: ["To be confirmed", "To be confirmed", "To be confirmed"],
    })),
  },
  women: {
    columns: ["Bust (cm)", "Waist (cm)", "Hip (cm)"],
    rows: ["XS", "S", "M", "L", "XL"].map((size) => ({
      size,
      values: ["To be confirmed", "To be confirmed", "To be confirmed"],
    })),
  },
};

export function SizeGuide({
  open,
  onOpenChange,
  initial,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial: Gender;
}) {
  const [gender, setGender] = useState<Gender>(initial);
  const chart = sizeCharts[gender];
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-border bg-charcoal">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl font-medium">Size guide</DialogTitle>
          <DialogDescription className="text-taupe">
            Official ALPHA measurements have not been supplied yet, so this chart is a placeholder
            and should not be used to choose a size.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-2" role="group" aria-label="Sizing for">
          {(["men", "women"] as const).map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={gender === g}
              onClick={() => setGender(g)}
              className={cn(
                "min-h-11 flex-1 border text-xs font-semibold tracking-[0.2em] uppercase",
                gender === g ? "border-gold bg-gold text-obsidian" : "border-border text-ivory",
              )}
            >
              {g === "men" ? "Men's" : "Women's"}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[26rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[0.65rem] tracking-[0.2em] text-gold uppercase">
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Size
                </th>
                {chart.columns.map((c) => (
                  <th key={c} scope="col" className="py-3 pr-4 font-semibold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chart.rows.map((row) => (
                <tr key={row.size} className="border-b border-border/60">
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    {row.size}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className="py-3 pr-4 text-taupe">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
