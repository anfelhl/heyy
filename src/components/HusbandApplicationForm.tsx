import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Send } from "lucide-react";
import { toast } from "sonner";

const HusbandApplicationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    profession: "",
    why: "",
    canHandle: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Application submitted! Miss Yasmina will review it... eventually 😄");
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card text-center py-16"
      >
        <Heart size={64} className="mx-auto text-love-red fill-love-red mb-4" />
        <h3 className="text-2xl font-display text-foreground mb-2">Application Received! 💌</h3>
        <p className="text-muted-foreground">
          Miss Yasmina's review committee (her grandma) will be in touch.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-6 max-w-lg mx-auto">
      <div>
        <label className="block text-sm font-sans font-medium text-muted-foreground mb-1">Name</label>
        <input
          required
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none transition font-body text-foreground"
          placeholder="Your full name"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-sans font-medium text-muted-foreground mb-1">Age</label>
          <input
            required
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none transition font-body text-foreground"
            placeholder="Age"
          />
        </div>
        <div>
          <label className="block text-sm font-sans font-medium text-muted-foreground mb-1">Profession</label>
          <input
            required
            type="text"
            value={formData.profession}
            onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none transition font-body text-foreground"
            placeholder="Your profession"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-sans font-medium text-muted-foreground mb-1">
          Why do you think you deserve her? 💭
        </label>
        <textarea
          required
          value={formData.why}
          onChange={(e) => setFormData({ ...formData, why: e.target.value })}
          className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none transition font-body text-foreground min-h-[100px] resize-none"
          placeholder="Write your best argument..."
        />
      </div>
      <div>
        <label className="block text-sm font-sans font-medium text-muted-foreground mb-3">
          Can you handle a strong, intelligent woman? 😄
        </label>
        <div className="flex gap-4">
          {["Yes, absolutely! 💪", "No, I'm not ready 😅"].map((option) => (
            <label
              key={option}
              className={`flex-1 text-center px-4 py-3 rounded-lg border-2 cursor-pointer transition-all font-sans text-sm ${
                formData.canHandle === option
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="canHandle"
                value={option}
                className="sr-only"
                onChange={(e) => setFormData({ ...formData, canHandle: e.target.value })}
              />
              {option}
            </label>
          ))}
        </div>
      </div>
      <button
        type="submit"
        className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-sans font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
      >
        <Send size={18} />
        Submit Application
      </button>
    </form>
  );
};

export default HusbandApplicationForm;
