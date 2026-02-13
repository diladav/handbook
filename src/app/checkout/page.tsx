"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Lock,
  ArrowLeft,
  Loader,
  Check,
  CreditCard,
} from "lucide-react";
import { useHandbookStore } from "@/store/handbook-store";

export default function CheckoutPage() {
  const router = useRouter();
  const { config, generatedHandbook, setIsPaid } = useHandbookStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    email: "user@company.com",
    cardNumber: "",
    expiry: "",
    cvc: "",
    country: "US",
  });

  const enabledSections = config.sections.filter((s) => s.enabled);
  const price = 39.0;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsPaid(true);
    setIsProcessing(false);
    router.push("/success");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ink-50 via-white to-brand-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-ink-600 hover:text-ink-900 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to builder
        </button>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT COLUMN: Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="card sticky top-8">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-ink-900 mb-2">
                  HandbookForge
                </h1>
                <p className="text-ink-500">Order Summary</p>
              </div>

              {/* Product Info */}
              <div className="space-y-6 mb-8 pb-8 border-b border-ink-200">
                <div>
                  <p className="text-sm text-ink-500 mb-1">Product</p>
                  <p className="text-lg font-semibold text-ink-900">
                    Custom Employee Handbook
                  </p>
                </div>

                <div>
                  <p className="text-sm text-ink-500 mb-1">Company</p>
                  <p className="text-lg font-semibold text-ink-900">
                    {config.company.name || "Your Company"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-ink-500 mb-2">Sections Included</p>
                  <div className="space-y-2">
                    {enabledSections.map((section) => (
                      <div
                        key={section.id}
                        className="flex items-center gap-2 text-sm text-ink-700"
                      >
                        <Check className="w-4 h-4 text-brand-600" />
                        {section.title}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-ink-500 mb-1">Export Format</p>
                  <div className="inline-block px-3 py-1 rounded-lg bg-brand-100 text-brand-700 text-sm font-medium">
                    {config.exportFormat === "pdf"
                      ? "PDF"
                      : config.exportFormat === "notion"
                      ? "Notion (Markdown)"
                      : "Google Docs (HTML)"}
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-baseline">
                  <span className="text-ink-600">Handbook</span>
                  <span className="text-2xl font-bold text-ink-900">
                    ${price.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-ink-500">One-time payment</p>
              </div>

              {/* Trust Badges */}
              <div className="space-y-3 pt-6 border-t border-ink-200">
                <div className="flex items-center gap-2 text-xs text-ink-600">
                  <Lock className="w-4 h-4 text-brand-600" />
                  SSL Encrypted & Secure
                </div>
                <p className="text-xs text-ink-500">
                  Your payment information is encrypted and secure.
                </p>
                <div className="mt-4 inline-block px-3 py-1.5 rounded-lg bg-green-50 border border-green-200">
                  <p className="text-xs font-semibold text-green-700">
                    Money-back guarantee
                  </p>
                  <p className="text-xs text-green-600">
                    30 days, no questions asked
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Payment Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="card">
              <h2 className="text-2xl font-bold text-ink-900 mb-6">
                Pay with card
              </h2>

              <form onSubmit={handlePayment} className="space-y-6">
                {/* Email */}
                <div>
                  <label className="input-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="you@company.com"
                    required
                  />
                </div>

                {/* Card Number */}
                <div>
                  <label className="input-label flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className="input-field font-mono"
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    required
                  />
                </div>

                {/* Expiry and CVC */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      className="input-field font-mono"
                      placeholder="12/25"
                      maxLength={5}
                      required
                    />
                  </div>
                  <div>
                    <label className="input-label">CVC</label>
                    <input
                      type="text"
                      name="cvc"
                      value={formData.cvc}
                      onChange={handleInputChange}
                      className="input-field font-mono"
                      placeholder="123"
                      maxLength={3}
                      required
                    />
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label className="input-label">Country</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="JP">Japan</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                {/* Payment Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="btn-brand w-full"
                >
                  {isProcessing ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Pay ${price.toFixed(2)}
                    </>
                  )}
                </button>

                {/* Security Footer */}
                <div className="pt-4 border-t border-ink-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Lock className="w-4 h-4 text-brand-600" />
                    <span className="text-sm font-semibold text-ink-700">
                      Secured by Stripe
                    </span>
                  </div>
                  <p className="text-xs text-center text-ink-500">
                    Your payment information is encrypted and secure.
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
