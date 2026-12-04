import React, { useEffect, useState } from 'react';
import { X, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { quoteService, type QuoteRequestItem } from '../../services/quoteService';
import { cmsService, type ShopProductCard } from '../../services/cmsService';

interface RequestQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  productId?: string;
  isPharmaceutical?: boolean;
  onSuccess?: (quote: QuoteRequestItem) => void;
}

export const RequestQuoteModal: React.FC<RequestQuoteModalProps> = ({
  isOpen,
  onClose,
  productName = 'Patient Monitor',
  productId = '',
  isPharmaceutical: defaultPharma = false,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    productName: productName || 'Patient Monitor',
    productId: productId || '',
    fullName: '',
    institution: '',
    jobTitle: '',
    email: '',
    phone: '',
    city: '',
    quantity: 1,
    message: '',
    licenceNumber: '',
    isPharmaceutical: defaultPharma,
  });

  const [shopProducts, setShopProducts] = useState<ShopProductCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    cmsService
      .getCmsShop()
      .then((res) => {
        const list = res?.headerSection?.products || [];
        setShopProducts(list);
      })
      .catch(() => {
        // Ignore shop fetch error and allow manual product entry
      });
  }, [isOpen]);

  if (!isOpen) return null;

  const isPharmaProduct = (p: ShopProductCard) =>
    Boolean(
      p.isPharmaceutical ||
        p.mohRegistrationNo?.trim() ||
        p.genericName?.trim() ||
        p.dosageFormStrength?.trim() ||
        (p.categories || []).some((c) => /pharma/i.test(c))
    );

  const handleSelectShopProduct = (selectedId: string) => {
    const matched = shopProducts.find((p, idx) => (p.id || p.slug || `prod-${idx}`) === selectedId);
    if (!matched) {
      setFormData((prev) => ({
        ...prev,
        productId: '',
      }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      productName: matched.name?.en || matched.name?.ar || prev.productName,
      productId: matched.id || matched.slug || '',
      isPharmaceutical: isPharmaProduct(matched),
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? Math.max(1, parseInt(value, 10) || 1) : value,
    }));
  };

  const resetForm = () => {
    setFormData({
      productName: productName || 'Patient Monitor',
      productId: productId || '',
      fullName: '',
      institution: '',
      jobTitle: '',
      email: '',
      phone: '',
      city: '',
      quantity: 1,
      message: '',
      licenceNumber: '',
      isPharmaceutical: defaultPharma,
    });
    setSubmitted(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.productName.trim()) {
      toast.error('Please enter or select a product name');
      return;
    }
    if (!formData.fullName.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    if (!formData.institution.trim()) {
      toast.error('Please enter your institution name');
      return;
    }
    if (!formData.email.trim()) {
      toast.error('Please enter your email');
      return;
    }
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(formData.email.trim())) {
      toast.error('Please enter a valid email');
      return;
    }
    if (!formData.phone.trim()) {
      toast.error('Please enter your phone number');
      return;
    }
    if (formData.isPharmaceutical && !formData.licenceNumber.trim()) {
      toast.error('Licence number is required for pharmaceutical products');
      return;
    }

    setLoading(true);
    try {
      const created = await quoteService.submitQuote({
        productName: formData.productName.trim(),
        productId: formData.productId,
        fullName: formData.fullName,
        institution: formData.institution,
        companyName: formData.institution,
        jobTitle: formData.jobTitle,
        businessEmail: formData.email,
        email: formData.email,
        phoneNumber: formData.phone,
        phone: formData.phone,
        city: formData.city,
        quantity: formData.quantity,
        message: formData.message,
        additionalRequirements: formData.message,
        licenceNumber: formData.licenceNumber,
        isPharmaceutical: formData.isPharmaceutical,
        source: 'website',
      });

      setSubmitted(true);
      toast.success('Quote request submitted successfully!');
      if (onSuccess) onSuccess(created);

      setTimeout(() => {
        handleClose();
      }, 1500);
    } catch (err: any) {
      console.error('Error submitting quote:', err);
      toast.error(err.message || 'Failed to submit quote request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#121622] border border-white/10 shadow-2xl overflow-hidden p-6 sm:p-7 text-white my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10 cursor-pointer"
          title="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-white">Thank You!</h3>
            <p className="text-sm text-white/60 max-w-sm">
              Your quote request for <span className="text-white font-semibold">&quot;{formData.productName}&quot;</span> has been received. Our team will contact you shortly.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-5 space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Request a Quote
              </h2>
              <p className="text-xs sm:text-sm text-white/60">
                Tell us about your requirements, and our team will get in touch with you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Product / Service Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {shopProducts.length > 0 && (
                  <div>
                    <label className="block text-xs font-medium text-white/90 mb-1.5">
                      Select Shop Product
                    </label>
                    <select
                      value={formData.productId}
                      onChange={(e) => handleSelectShopProduct(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white focus:outline-none focus:border-red-500/80 transition-colors cursor-pointer"
                    >
                      <option value="">-- Custom / Other Product --</option>
                      {shopProducts.map((p, idx) => {
                        const val = p.id || p.slug || `prod-${idx}`;
                        return (
                          <option key={val} value={val}>
                            {p.name?.en || p.name?.ar || val}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                )}

                <div className={shopProducts.length > 0 ? '' : 'sm:col-span-2'}>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="productName"
                    value={formData.productName}
                    onChange={handleChange}
                    required
                    placeholder="Product or Service Name"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>
              </div>

              {/* Full Name & Institution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    Full name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    Institution <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    placeholder="Hospital, clinic, or company"
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>
              </div>

              {/* Job Title & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    Job title
                  </label>
                  <input
                    type="text"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    placeholder="e.g. Procurement Manager"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Baghdad"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>
              </div>

              {/* Quantity & Pharmaceutical Licence */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    Quantity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/90 mb-1.5">
                    Licence number{' '}
                    <span className="text-[10px] text-white/50">
                      (required for pharma only)
                    </span>
                    {formData.isPharmaceutical && <span className="text-red-500"> *</span>}
                  </label>
                  <input
                    type="text"
                    name="licenceNumber"
                    value={formData.licenceNumber}
                    onChange={handleChange}
                    required={formData.isPharmaceutical}
                    placeholder="e.g. PH-LIC-2025-441"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/80 transition-colors"
                  />
                </div>
              </div>

              {/* Pharma Toggle */}
              <label className="inline-flex items-center gap-2 text-xs text-white/75 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="isPharmaceutical"
                  checked={formData.isPharmaceutical}
                  onChange={handleChange}
                  className="rounded border-white/20 bg-[#191f30] text-[#F68E2D] focus:ring-[#F68E2D]"
                />
                <span>This quote is for a pharmaceutical product (Licence number required)</span>
              </label>

              {/* Message */}
              <div>
                <label className="block text-xs font-medium text-white/90 mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Enter your message or specifications..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#191f30] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/80 transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl font-semibold text-sm text-white bg-[#701620] hover:bg-[#851824] active:bg-[#5a1018] border border-red-500/30 transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Quote Request'
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
