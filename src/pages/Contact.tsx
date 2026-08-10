import { useState, type FormEvent, type ChangeEvent } from 'react';
import { Mail, Phone, MapPin, Loader2, CheckCircle2, AlertTriangle } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import axios from 'axios';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

// Static contact info — no API required
const contactInfo = {
  email: 'cinorightsoftware@gmail.com',
  phone: '9521034523',
  address: '2nd Floor Jhakhad Plaza, Nemi Nagar Extension, S24, Vaishali Nagar, Jaipur, Rajasthan, India, 302021',
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });


  const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [apiError, setApiError] = useState<string>('');

  // Strict Validation Rules
  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 3) return 'Name must be at least 3 characters long';
        if (!/^[a-zA-Z\s]+$/.test(value)) return 'Name can only contain letters and spaces';
        return '';
      case 'email':
        if (!value) return 'Email is required';
        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) return 'Please enter a valid email address';
        return '';
      case 'phone':
        if (!value) return 'Phone number is required';
        if (!/^\d{10}$/.test(value)) return 'Phone number must be exactly 10 digits';
        return '';
      case 'subject':
        if (!value.trim()) return 'Subject is required';
        if (value.trim().length < 5) return 'Subject must be at least 5 characters long';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 15) return 'Message must be at least 15 characters long';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newErrors: FormErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof FormData]);
      if (error) {
        newErrors[key as keyof FormErrors] = error;
      }
    });

    const allTouched: Record<string, boolean> = {};
    Object.keys(formData).forEach(key => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setApiError('');

    try {
    const response = await apiClient.post("/user/enquiry/create-enquiry", formData);
    console.log(response.data);
    if(response.data.success){
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTouched({});
      setErrors({});
    }else{
      setSubmitStatus('error');
      setApiError(response.data.message);
    }
    } catch {
      setSubmitStatus('error');
      setApiError('Unable to connect to the server right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-800 font-sans min-h-[calc(100vh-80px)] py-12 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex items-center justify-center">

      {/* Decorative 3D Spheres & Shapes in background */}
      <div className="absolute top-[10%] left-[5%] h-12 w-12 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#cbd5e1_50%,#64748b_100%)] shadow-lg -z-10 animate-bounce" style={{ animationDuration: '6s' }}></div>
      <div className="absolute bottom-[6%] right-[3%] h-14 w-14 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#e2e8f0_30%,#94a3b8_70%,#475569_100%)] shadow-lg -z-10"></div>
      <div className="absolute top-[20%] right-[35%] h-6 w-6 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#8dc63e_60%,#32468c_100%)] shadow-md -z-10 animate-pulse"></div>

      <div className="mx-auto max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side: Contact details */}
        <div className="lg:col-span-5 text-left space-y-6 lg:sticky lg:top-24">

          <ScrollReveal direction="down-from-top">
            {/* Heading with wavy underline */}
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Contact <br />
              <span className="relative inline-block text-slate-900 mt-1">
                Our Team
              </span>
            </h2>

            <p className="text-slate-500 font-semibold text-sm sm:text-base leading-relaxed mt-4">
              Need help with merchant onboarding, transactions, or technical integrations? Write to us, and our regional desk will respond shortly.
            </p>

            <div className="space-y-4 pt-4 mt-4">
              {/* Address Card */}
              <ScrollReveal direction="down-from-top" delay={100}>
                <div className="bg-white/60 backdrop-blur-md border border-slate-200/50 p-4 rounded-3xl flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="p-3 rounded-4xl bg-brand-primary text-white shrink-0 shadow-sm">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider block">Corporate HQ</span>
                    <span className="text-slate-800 text-sm font-black block mt-0.5">{contactInfo.address}</span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Email Card */}
              <ScrollReveal direction="down-from-top" delay={200}>
                <div className="bg-white/60 backdrop-blur-md border border-slate-200/50 p-4 rounded-3xl flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="p-3 rounded-4xl bg-brand-primary text-white shrink-0 shadow-sm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider block">Official Support</span>
                    <span className="text-slate-800 text-sm font-black block mt-0.5">
                      <a href={`mailto:${contactInfo.email}`} className="hover:underline">{contactInfo.email}</a>
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Phone Card */}
              <ScrollReveal direction="down-from-top" delay={300}>
                <div className="bg-white/60 backdrop-blur-md border border-slate-200/50 p-4 rounded-3xl flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="p-3 rounded-4xl bg-brand-primary text-white shrink-0 shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider block">Partner Helpline</span>
                    <span className="text-slate-800 text-sm font-black block mt-0.5">+91 {contactInfo.phone}</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>

        </div>

        {/* Right Side: Strictly Validated Form (White card on beige background) */}
        <div className="lg:col-span-7 w-full">
          <ScrollReveal direction="zoom" delay={150}>
            <div className="rounded-[36px] border border-slate-200 bg-white p-6 md:p-8 shadow-sm text-left">
              {submitStatus === 'success' && (
                <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-emerald-700 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0 text-emerald-600 animate-pulse" />
                  <div>
                    <p className="font-bold text-sm">Form Submitted Successfully!</p>
                    <p className="text-xs mt-1 text-slate-655">
                      Your inquiry has been successfully sent to the panel database. Our support desk will reach you soon.
                    </p>
                  </div>
                </div>
              )}

            {submitStatus === 'error' && (
              <div className="mb-6 rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 text-rose-700 flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0 text-rose-600" />
                  <div>
                    <p className="font-bold text-sm">Submission Failed</p>
                    <p className="text-xs mt-1 text-slate-655">
                      Error: <code className="bg-slate-100 border border-slate-200 px-1 py-0.5 rounded text-rose-750">{apiError}</code>
                    </p>
                  </div>
                </div>

              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              {/* Name Field */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full rounded-3xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all ${touched.name && errors.name
                      ? 'border-rose-500/60 focus:border-rose-500'
                      : touched.name && !errors.name
                        ? 'border-emerald-500/60 focus:border-emerald-500'
                        : 'border-slate-200 focus:border-brand-primary'
                    }`}
                  placeholder="Enter Your Name"
                />
                {touched.name && errors.name && (
                  <p className="mt-1.5 text-xs text-rose-600 font-semibold">{errors.name}</p>
                )}
              </div>

              {/* Grid: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full rounded-3xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all ${touched.email && errors.email
                        ? 'border-rose-500/60 focus:border-rose-500'
                        : touched.email && !errors.email
                          ? 'border-emerald-500/60 focus:border-emerald-500'
                          : 'border-slate-200 focus:border-brand-primary'
                      }`}
                    placeholder="example@example.com"
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 font-semibold">{errors.email}</p>
                  )}
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={10}
                    className={`w-full rounded-3xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all ${touched.phone && errors.phone
                        ? 'border-rose-500/60 focus:border-rose-500'
                        : touched.phone && !errors.phone
                          ? 'border-emerald-500/60 focus:border-emerald-500'
                          : 'border-slate-200 focus:border-brand-primary'
                      }`}
                    placeholder="Mobile no."
                  />
                  {touched.phone && errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-600 font-semibold">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Subject Field */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full rounded-3xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all ${touched.subject && errors.subject
                      ? 'border-rose-500/60 focus:border-rose-500'
                      : touched.subject && !errors.subject
                        ? 'border-emerald-500/60 focus:border-emerald-500'
                        : 'border-slate-200 focus:border-brand-primary'
                    }`}
                  placeholder="Merchant Onboarding Query"
                />
                {touched.subject && errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-600 font-semibold">{errors.subject}</p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full rounded-3xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all resize-none ${touched.message && errors.message
                      ? 'border-rose-500/60 focus:border-rose-500'
                      : touched.message && !errors.message
                        ? 'border-emerald-500/60 focus:border-emerald-500'
                        : 'border-slate-200 focus:border-brand-primary'
                    }`}
                  placeholder="Please describe your query in detail (minimum 15 characters)..."
                />
                {touched.message && errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 font-semibold">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 rounded-4xl bg-slate-950 hover:bg-brand-primary text-white border border-transparent py-4 text-sm font-black transition-all duration-300 shadow-xl hover:shadow-brand-primary/20 active:scale-98 cursor-pointer disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-brand-secondary" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <span>Submit Inquiry</span>
                )}
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </div>
    </div>
  );
}
