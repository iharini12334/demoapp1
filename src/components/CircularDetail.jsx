import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Building2,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Hash,
} from 'lucide-react';
import { Badge } from './Badge';
import { Button } from './Button';
import { ProcedureSteps } from './ProcedureSteps';
import { DocumentChecklist } from './DocumentChecklist';

export function CircularDetail({
  circular,
  onBack,
  isBookmarked = false,
  onToggleBookmark,
}) {
  const [showPdf, setShowPdf] = useState(false);

  if (!circular) return null;

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#D97706] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Circulars
      </button>

      <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="navy">{circular.department}</Badge>
            {circular.docType && (
              <Badge variant="saffron">{circular.docType}</Badge>
            )}
            {circular.status && (
              <Badge variant={circular.status === 'Active' ? 'success' : 'neutral'}>
                {circular.status}
              </Badge>
            )}
          </div>
          {onToggleBookmark && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onToggleBookmark(circular)}
            >
              <Bookmark
                className={`h-4 w-4 ${
                  isBookmarked ? 'fill-[#FF9933] text-[#FF9933]' : ''
                }`}
              />
              {isBookmarked ? 'Remove Bookmark' : 'Bookmark'}
            </Button>
          )}
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
          {circular.title}
        </h1>

        {/* Metadata bar */}
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-y border-slate-100 py-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1F3A]">
            <Hash className="h-3.5 w-3.5 text-[#FF9933]" />
            Ref: {circular.code}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            Published: {circular.date}
          </span>
          {circular.category && (
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-slate-400" />
              Category: {circular.category}
            </span>
          )}
        </div>

        {/* Description */}
        <div className="mt-6 space-y-3 text-sm leading-relaxed text-slate-700">
          <h2 className="text-base font-semibold text-[#0B1F3A]">
            Official Description
          </h2>
          <p>
            {circular.description ||
              circular.summary ||
              'This official government circular outlines updated operational guidelines, compliance timelines, and citizen service procedures issued by the respective department.'}
          </p>
          <p>
            All concerned offices and citizens are advised to review the
            attached official PDF document for complete clauses, annexures, and
            effective dates.
          </p>
        </div>

        {/* Step-by-step Procedure */}
        <ProcedureSteps steps={circular.steps} />

        {/* Document Checklist */}
        <DocumentChecklist documents={circular.documents} />

        {/* Source & PDF Actions */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
          <div className="text-xs text-slate-600">
            <span className="block font-semibold text-[#0B1F3A]">
              Official Source
            </span>
            <a
              href={circular.sourceUrl || '#'}
              onClick={(e) => {
                if (!circular.sourceUrl) e.preventDefault();
              }}
              className="mt-0.5 inline-flex items-center gap-1 text-[#0B1F3A] underline hover:text-[#D97706]"
            >
              {circular.source || `${circular.department} Official Gazette`}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowPdf((prev) => !prev)}
            >
              <FileText className="h-4 w-4 text-[#FF9933]" />
              {showPdf ? 'Hide PDF' : 'View PDF'}
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowPdf(true)}
            >
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Inline PDF Viewer */}
        {showPdf && (
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <div className="flex items-center justify-between bg-[#0B1F3A] px-4 py-2.5 text-xs text-white">
              <span className="font-semibold">
                {circular.code}.pdf — Official Document Preview
              </span>
              <span className="text-[#FF9933]">Page 1 of 1</span>
            </div>
            <div className="p-6 sm:p-8">
              <div className="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-6 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Government of Circulara • {circular.department}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#0B1F3A]">
                  {circular.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Reference: {circular.code} | Date: {circular.date}
                </p>
                <hr className="my-4 border-slate-200" />
                <p className="text-sm leading-relaxed text-slate-700">
                  {circular.description ||
                    circular.summary ||
                    'Official circular directive issued for immediate public notice and departmental compliance.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </article>
    </section>
  );
}
