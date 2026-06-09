import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import api, { formatApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CreditCard, ShieldCheck, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function Payment() {
  const { user, refreshMe } = useAuth();
  const navigate = useNavigate();
  const [razorpayReady, setRazorpayReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mockForm, setMockForm] = useState({
    card_number: "4242 4242 4242 4242",
    card_holder: user?.name || "",
    expiry: "12/29",
    cvv: "123",
  });

  useEffect(() => {
    api.get("/integrations/public").then((r) => setRazorpayReady(r.data.razorpay)).catch(() => {});
  }, []);

  if (user?.paid) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-6 text-center">
        <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
        <h1 className="font-serif text-4xl text-maroon">You're all set.</h1>
        <p className="text-neutral-700 mt-3">Your account is active. Browse profiles to begin.</p>
        <Button data-testid="paid-continue-btn" onClick={() => navigate("/browse")} className="mt-6 bg-maroon text-white hover:bg-[#5A1720]">Browse profiles</Button>
      </div>
    );
  }

  const payWithRazorpay = async () => {
    if (!window.Razorpay) {
      toast.error("Razorpay script not loaded. Please refresh.");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/auth/pay/order", {});
      if (data.status === "already_paid") {
        await refreshMe();
        navigate("/browse", { replace: true });
        return;
      }
      const options = {
        key: data.key_id,
        amount: data.amount,
        currency: data.currency,
        name: "Sakhya Matrimony",
        description: "Lifetime access fee",
        order_id: data.order_id,
        prefill: { name: data.name, email: data.email, contact: data.contact },
        theme: { color: "#732029" },
        handler: async (response) => {
          try {
            await api.post("/auth/pay/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            toast.success("Payment successful!");
            await refreshMe();
            navigate("/browse", { replace: true });
          } catch (err) {
            toast.error(formatApiError(err));
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (resp) => {
        toast.error(`Payment failed: ${resp.error?.description || "Unknown error"}`);
      });
      rzp.open();
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  const payMock = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/pay", { card_number: mockForm.card_number, card_holder: mockForm.card_holder });
      toast.success(`Payment success · ${data.payment_id}`);
      await refreshMe();
      navigate("/browse", { replace: true });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <div className="text-center mb-8">
        <div className="ornament-divider mb-3"><span className="text-xs uppercase tracking-[0.3em]">One-time access fee</span></div>
        <h1 className="font-serif text-5xl text-maroon">Unlock Sakhya for ₹99</h1>
        <p className="text-neutral-700 mt-3 max-w-lg mx-auto">A one-time payment that grants you lifetime access to view verified profile bios.</p>
        {razorpayReady ? (
          <Badge className="mt-3 bg-emerald-100 text-emerald-800 border-0" data-testid="razorpay-live-badge">
            <ShieldCheck className="w-3 h-3 mr-1" /> Secure payment by Razorpay
          </Badge>
        ) : (
          <Badge className="mt-3 bg-amber-100 text-amber-800 border-0" data-testid="razorpay-mock-badge">
            <Sparkles className="w-3 h-3 mr-1" /> Mock mode · no real charge
          </Badge>
        )}
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          {razorpayReady ? (
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-8 text-center space-y-4">
              <CreditCard className="w-10 h-10 text-maroon mx-auto" />
              <h2 className="font-serif text-2xl text-maroon">Pay securely with Razorpay</h2>
              <p className="text-sm text-neutral-700">UPI, cards, netbanking, wallets — all supported. ₹99 one-time.</p>
              <Button data-testid="razorpay-btn" onClick={payWithRazorpay} disabled={loading} className="w-full bg-maroon text-white hover:bg-[#5A1720] h-12 text-base">
                {loading ? "Opening checkout…" : "Pay ₹99 with Razorpay"}
              </Button>
            </div>
          ) : (
            <form onSubmit={payMock} className="bg-white border border-[#E5E0D8] rounded-xl p-8 space-y-5">
              <div className="flex items-center gap-2 text-sm text-neutral-700">
                <CreditCard className="w-4 h-4 text-brand" />
                <span>Mock payment — no real card will be charged. Add Razorpay keys to enable live payments.</span>
              </div>
              <div>
                <Label htmlFor="cn">Card number</Label>
                <Input id="cn" data-testid="pay-card-number" value={mockForm.card_number} onChange={(e) => setMockForm({ ...mockForm, card_number: e.target.value })} required className="mt-1 font-mono" />
              </div>
              <div>
                <Label htmlFor="ch">Card holder</Label>
                <Input id="ch" data-testid="pay-card-holder" value={mockForm.card_holder} onChange={(e) => setMockForm({ ...mockForm, card_holder: e.target.value })} required className="mt-1" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="exp">Expiry</Label>
                  <Input id="exp" data-testid="pay-expiry" value={mockForm.expiry} onChange={(e) => setMockForm({ ...mockForm, expiry: e.target.value })} required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input id="cvv" data-testid="pay-cvv" value={mockForm.cvv} onChange={(e) => setMockForm({ ...mockForm, cvv: e.target.value })} required className="mt-1" />
                </div>
              </div>
              <Button data-testid="pay-submit-btn" type="submit" disabled={loading} className="w-full bg-maroon text-white hover:bg-[#5A1720] h-11 text-base">
                {loading ? "Processing…" : "Pay ₹99 (mock)"}
              </Button>
            </form>
          )}
        </div>
        <aside className="md:col-span-2 bg-[#F5EFE3] border border-[#E5E0D8] rounded-xl p-6">
          <div className="font-serif text-2xl text-maroon mb-2">Order summary</div>
          <div className="flex justify-between text-sm text-neutral-700 py-1"><span>Lifetime access fee</span><span>₹99.00</span></div>
          <div className="flex justify-between text-sm text-neutral-700 py-1"><span>Taxes</span><span>₹0.00</span></div>
          <div className="border-t border-[#E5E0D8] my-3" />
          <div className="flex justify-between font-medium text-lg text-maroon"><span>Total</span><span>₹99.00</span></div>
          <ul className="text-sm text-neutral-700 mt-6 space-y-2">
            <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-brand mt-0.5" /> One-time payment, lifetime access.</li>
            <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-brand mt-0.5" /> Photos & contact remain protected always.</li>
            <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-brand mt-0.5" /> Broker shares contact only after mutual consent.</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
