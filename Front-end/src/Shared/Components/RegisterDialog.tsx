import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/Shared/Components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/Shared/Components/ui/dialog";
import { Input } from "@/Shared/Components/ui/input";
import { Label } from "@/Shared/Components/ui/label";

export type Field = { name: string; label: string; type?: string; placeholder?: string; full?: boolean };

export function RegisterDialog({ trigger, title, description, fields, successMessage }: {
  trigger: ReactNode;
  title: string;
  description: string;
  fields: Field[];
  successMessage: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
            toast.success(successMessage);
          }}
        >
          {fields.map((f) => (
            <div key={f.name} className={`grid gap-1.5 ${f.full ? "sm:col-span-2" : ""}`}>
              <Label htmlFor={f.name}>{f.label}</Label>
              <Input id={f.name} type={f.type ?? "text"} placeholder={f.placeholder} />
            </div>
          ))}
          <DialogFooter className="sm:col-span-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
