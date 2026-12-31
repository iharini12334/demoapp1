const DEFAULT_STEPS = [
  {
    title: 'Verify Eligibility & Required Documents',
    explanation:
      'Review the circular guidelines and gather supporting documents such as citizen ID, address proof, or department reference numbers.',
  },
  {
    title: 'Submit Online Application',
    explanation:
      'Complete the digital form on the Circulara portal, attach scanned copies in PDF/JPG format, and verify all entered details.',
  },
  {
    title: 'Department Verification & Review',
    explanation:
      'The concerned department officer verifies your submission. You can track real-time status updates under My Progress.',
  },
  {
    title: 'Receive Digitally Signed Certificate',
    explanation:
      'Once approved, download your QR-verifiable document directly from the portal or collect a certified copy if required.',
  },
];

export function ProcedureSteps({ steps = DEFAULT_STEPS }) {
  return (
    <div className="mt-8 space-y-4">
      <h2 className="text-base font-semibold text-[#0B1F3A]">
        Step-by-Step Government Procedure
      </h2>

      <ol className="space-y-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-sm font-bold text-[#FF9933]">
              {index + 1}
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {step.explanation}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
