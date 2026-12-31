import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare, Send, Star } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { validateRequired } from '../utils/validators';
import { Button } from './Button';

const ISSUE_CATEGORIES = [
  'General Feedback',
  'Circular Information',
  'PDF / Document Issue',
  'Technical / UI Bug',
];

const FAQS = [
  {
    q: 'Are the circulars shown in Circulara official government notifications?',
    a: 'No. Circulara currently displays clearly labelled demonstration records for preview and workflow testing.',
  },
  {
    q: 'Where are my bookmarks, checklists, and settings stored?',
    a: 'All demonstration data is saved locally in your browser/device storage (localStorage).',
  },
  {
    q: 'How do I track my government procedure progress?',
    a: 'Open the My Progress tab to update any procedure between Pending, In Progress, and Completed.',
  },
];

export function SupportView() {
  const [feedbackList, setFeedbackList] = useLocalStorage('circulara_feedback', []);
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState(ISSUE_CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msgError = validateRequired(message, 'Feedback message');
    if (msgError) {
      setError(msgError);
      setSubmitted(false);
      return;
    }

    setFeedbackList((prev) => [
      {
        id: `fb-${Date.now()}`,
        rating,
        category,
        message: message.trim(),
        date: new Date().toLocaleDateString(),
      },
      ...prev,
    ]);
    setMessage('');
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
          <MessageSquare className="h-5 w-5 text-[#0B1F3A]" />
          <div>
            <h3 className="text-base font-bold text-[#0B1F3A]">Feedback &amp; Support</h3>
            <p className="text-xs text-slate-500">
              Share your experience or report an issue. Demonstration feedback is stored locally.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <span className="block text-xs font-medium text-slate-500">Rating</span>
            <div className="mt-1.5 flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} stars`}
                  onClick={() => setRating(star)}
                  className="rounded p-1 hover:bg-slate-100 cursor-pointer"
                >
                  <Star
                    className={`h-5 w-5 ${
                      star <= rating
                        ? 'fill-[#FF9933] text-[#FF9933]'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <label className="block text-sm">
            <span className="text-xs font-medium text-slate-500">Issue Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
            >
              {ISSUE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm">
            <span className="text-xs font-medium text-slate-500">Message</span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError('');
              }}
              placeholder="Describe your feedback or issue..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
            />
            {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
          </label>

          <div className="flex items-center gap-3">
            <Button type="submit" variant="primary" size="sm">
              <Send className="h-4 w-4" />
              Submit Feedback
            </Button>
            {submitted && (
              <span className="text-xs font-medium text-emerald-700">
                Feedback saved locally ({feedbackList.length} total).
              </span>
            )}
          </div>
        </form>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
          <HelpCircle className="h-5 w-5 text-[#0B1F3A]" />
          <h3 className="text-base font-bold text-[#0B1F3A]">Frequently Asked Questions</h3>
        </div>
        <div className="mt-3 divide-y divide-slate-100">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="py-3">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-2 text-left text-sm font-semibold text-[#0B1F3A] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && <p className="mt-2 text-xs text-slate-600">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
