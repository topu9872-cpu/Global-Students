"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CreditCard, Plus, Trash2, X } from "lucide-react";
import type { SubscriptionPlan } from "./types/Subscriptions";

interface SubscriptionCardFormModalProps {
  open: boolean;
  plans?: SubscriptionPlan[];
  initialPlan?: SubscriptionPlan | null;
  initialData?: SubscriptionPlan | null;
  onClose: () => void;
  onSubmit: (plan: SubscriptionPlan, isEdit: boolean) => void;
}



















export default function SubscriptionCardFormModal({
  open,
  initialPlan = null,
  onClose,
  onSubmit,
}: SubscriptionCardFormModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [monthlyPrice, setMonthlyPrice] = useState("0");
  const [yearlyPrice, setYearlyPrice] = useState("0");
  const [discount, setDiscount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [newFeature, setNewFeature] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [isPopular, setIsPopular] = useState(false);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!open) return;

    const singlePlan =
      initialPlan && !Array.isArray(initialPlan) ? initialPlan : null;

    if (singlePlan) {
      setName(singlePlan.name);
      setDescription(singlePlan.description);
      setMonthlyPrice(String(singlePlan.monthlyPrice));
      setYearlyPrice(String(singlePlan.yearlyPrice));
      const existingOff = (singlePlan as SubscriptionPlan & { offPercent?: number })
        .offPercent;
      setDiscount(
        typeof existingOff === "number" && existingOff > 0
          ? String(existingOff)
          : ""
      );
      setCurrency(singlePlan.currency || "USD");
      setFeatures([...singlePlan.features]);
      setIsPopular(singlePlan.isPopular);
      setIsActive(singlePlan.isActive);
      setNewFeature("");
    } else {
      setName("");
      setDescription("");
      setMonthlyPrice("0");
      setYearlyPrice("0");
      setDiscount("");
      setCurrency("USD");
      setFeatures([]);
      setIsPopular(false);
      setIsActive(true);
      setNewFeature("");
    }
  }, [open, initialPlan]);

  if (!open) return null;

  const singlePlan =
    initialPlan && !Array.isArray(initialPlan) ? initialPlan : null;

  const handleAddFeature = () => {
    const trimmed = newFeature.trim();
    if (!trimmed) return;
    setFeatures((prev) => [...prev, trimmed]);
    setNewFeature("");
  };

  const handleUpdateFeature = (index: number, value: string) => {
    setFeatures((prev) => prev.map((item, idx) => (idx === index ? value : item)));
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const parsedMonthly = Number.isFinite(parseFloat(monthlyPrice))
      ? Math.max(0, parseFloat(monthlyPrice))
      : 0;
    const parsedYearly = Number.isFinite(parseFloat(yearlyPrice))
      ? Math.max(0, parseFloat(yearlyPrice))
      : 0;

    const rawDiscount = discount.trim() === "" ? 0 : parseFloat(discount);
    const parsedDiscount = Number.isFinite(rawDiscount)
      ? Math.min(100, Math.max(0, rawDiscount))
      : 0;

    const cleanedFeatures = features.map((f) => f.trim()).filter(Boolean);

    const planRecord: SubscriptionPlan = {
      id: singlePlan?.id ?? `PLAN-${Date.now().toString().slice(-4)}`,
      name: trimmedName,
      description: description.trim() || "Subscription plan tier.",
      monthlyPrice: parsedMonthly,
      yearlyPrice: parsedYearly,
      currency: currency.trim() || "USD",
      features:
        cleanedFeatures.length > 0 ? cleanedFeatures : ["Core platform access"],
      isActive,
      isPopular,
    };

    (planRecord as SubscriptionPlan & { offPercent?: number }).offPercent =
      parsedDiscount;

    onSubmit(planRecord, Boolean(singlePlan));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600">
              <CreditCard size={18} />
            </div>
            <div>
              <h3 className="text-lg font-semibold">
                {singlePlan ? "Edit Plan Card" : "Create Plan Card"}
              </h3>
              <p className="text-xs text-slate-500">
                {singlePlan
                  ? `Updating ${singlePlan.id}`
                  : "Configure pricing, optional discount, and plan features"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={18} />
          </button>
        </div>

        <label className="block space-y-1 text-xs font-semibold text-slate-700">
          <span>Plan Name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Pro Creator"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
          />
        </label>

        <label className="block space-y-1 text-xs font-semibold text-slate-700">
          <span>Description</span>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short summary for the pricing card..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
          />
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block space-y-1 text-xs font-semibold text-slate-700">
            <span>Monthly ({currency})</span>
            <input
              type="number"
              step="0.01"
              min="0"
              value={monthlyPrice}
              onChange={(e) => setMonthlyPrice(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
            />
          </label>

          <label className="block space-y-1 text-xs font-semibold text-slate-700">
            <span>Yearly ({currency})</span>
            <input
              type="number"
              step="0.01"
              min="0"
              value={yearlyPrice}
              onChange={(e) => setYearlyPrice(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
            />
          </label>

          <label className="block space-y-1 text-xs font-semibold text-slate-700">
            <span>Discount (%) (Optional)</span>
            <input
              type="number"
              step="1"
              min="0"
              max="100"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              placeholder="Optional"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-normal outline-none focus:border-indigo-500 focus:bg-white"
            />
          </label>
        </div>

        <div className="space-y-2.5">
          <span className="block text-xs font-semibold text-slate-700">
            Features (one by one)
          </span>

          <div className="flex gap-2">
            <input
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddFeature();
                }
              }}
              placeholder="Add a feature..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:bg-white"
            />
            <button
              type="button"
              onClick={handleAddFeature}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              <Plus size={15} /> Add
            </button>
          </div>

          <div className="space-y-2">
            {features.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  value={feat}
                  onChange={(e) => handleUpdateFeature(idx, e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveFeature(idx)}
                  aria-label="Remove feature"
                  className="rounded-xl border border-slate-200 p-2 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-5 pt-1 text-xs font-medium text-slate-700">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={isPopular}
              onChange={(e) => setIsPopular(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
            Mark as Popular
          </label>

          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
            Plan Active
          </label>
        </div>

        <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:from-indigo-700 hover:to-violet-700"
          >
            {singlePlan ? "Save Plan Card" : "Create Plan Card"}
          </button>
        </div>
      </form>
    </div>
  );
}