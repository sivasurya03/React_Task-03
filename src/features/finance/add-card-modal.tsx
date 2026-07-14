"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFinanceStore } from "@/store/finance-store";

const schema = z.object({
  number: z.string().min(16, "Enter a valid card number"),
  holder: z.string().min(2, "Card holder is required"),
  month: z.string().min(1).max(2),
  year: z.string().min(2).max(4),
});
type FormValues = z.infer<typeof schema>;

export function AddCardModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const addCard = useFinanceStore((s) => s.addCard);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { number: "", holder: "", month: "", year: "" },
  });

  const onSubmit = (values: FormValues) => {
    addCard({
      id: `card-${Date.now()}`,
      holder: values.holder,
      number: values.number,
      month: values.month,
      year: values.year,
      balance: 0,
      color: "dark",
    });
    toast.success("Card added successfully");
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>Add Card</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogBody>
            <div className="space-y-1.5">
              <Label>Card Number</Label>
              <Input placeholder="5890 - 6858 - 6332 - 9843" {...register("number")} />
              {errors.number && <p className="text-xs text-destructive">{errors.number.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>Card Holder</Label>
              <Input placeholder="Regina Cooper" {...register("holder")} />
              {errors.holder && <p className="text-xs text-destructive">{errors.holder.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Month</Label>
                <Input placeholder="12" {...register("month")} />
              </div>
              <div className="space-y-1.5">
                <Label>Year</Label>
                <Input placeholder="2028" {...register("year")} />
              </div>
            </div>
          </DialogBody>
          <DialogFooter>
            <Button type="submit" className="w-full">Add Card</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
