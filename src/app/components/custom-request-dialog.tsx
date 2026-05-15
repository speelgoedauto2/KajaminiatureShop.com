import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { CheckCircle2 } from "lucide-react";

type CustomRequestDialogProps = {
  trigger: ReactNode;
};

export function CustomRequestDialog({ trigger }: CustomRequestDialogProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    scale: "",
    description: "",
    deadline: "",
  });

  function handleChange(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", scale: "", description: "", deadline: "" });
      }, 200);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-lg bg-card border-primary/20">
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7 text-primary" />
            </div>
            <DialogTitle className="text-2xl">Request Sent</DialogTitle>
            <DialogDescription>
              Thank you! I will get back to you with ideas and a quote as soon as I can.
            </DialogDescription>
            <Button onClick={() => handleOpenChange(false)} className="mt-2">
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Custom Request</DialogTitle>
              <DialogDescription>
                Tell me a little about what you have in mind. I will get back to you with
                ideas and a quote.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your name</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Jane Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="you@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="scale">Scale (e.g. 1:6, 1:12, 1:24)</Label>
                <Input
                  id="scale"
                  required
                  value={form.scale}
                  onChange={handleChange("scale")}
                  placeholder="1:12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">What would you like me to make?</Label>
                <Textarea
                  id="description"
                  required
                  value={form.description}
                  onChange={handleChange("description")}
                  placeholder="Describe the piece, the colours, any reference photos you have in mind..."
                  className="min-h-[110px]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deadline">Do you have a deadline? (optional)</Label>
                <Input
                  id="deadline"
                  value={form.deadline}
                  onChange={handleChange("deadline")}
                  placeholder="e.g. before Christmas, no rush, ..."
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Send Request
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
