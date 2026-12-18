import React, { useEffect } from "react";

const TERMS_ITEMS = [
  {
    title: "Attendance Requirement:",
    body: "Candidates must maintain a minimum of 90% attendance during the Classroom Training (CT) period. Low attendance may lead to disqualification from the program.",
  },
  {
    title: "Assessment Criteria:",
    body: "Participants are required to score more than 70% in all assessments, assignments, presentations, and evaluation activities conducted during the training.",
  },
  {
    title: "Professional Conduct:",
    body: "All candidates are expected to maintain discipline, professionalism, and respectful behavior within the training premises. Any misconduct may result in strict action or removal from the program.",
  },
  {
    title: "Dress Code Compliance:",
    body: "Formal dress code and proper grooming standards are mandatory throughout the training period. Non-compliance may impact evaluation and participation.",
  },
  {
    title: "Punctuality & Participation:",
    body: "Candidates must report on time for all sessions, actively participate in classroom activities, and submit assigned tasks within deadlines. Repeated delays or negligence may affect certification eligibility.",
  },
];

const DISCLOSURE_ITEMS = [
  {
    title: "Program Ownership & Management:",
    body: "This program is conceptualized, conducted, delivered, and managed solely by Crack-ED. All training, curriculum, assessments, candidate support, and program administration are the exclusive responsibility of Crack-ED.",
  },
  {
    title: "Training Fee Disclaimer:",
    body: "All training/course fees are collected solely by Crack-ED. Quess does not collect, receive, process, or derive any financial benefit from the training/course fees paid by candidates.",
  },
  {
    title: "Role of Quess:",
    body: "Quess is associated with this program only as the Hiring Partner/Sourcing Partner. Quess is not a co-organiser, training partner, or program operator, and has no role in conducting or managing the training.",
  },
  {
    title: "Placement Disclaimer:",
    body: "Candidates who successfully complete the training program may be considered for placement opportunities with Quess, subject to: Business requirements and availability of open positions. Successful completion of the prescribed selection process. Satisfactory background verification and any other employment eligibility criteria applicable at the time of hiring.",
  },
];

function GuidelineBlock({ index, title, body }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="service-guidelines-item-title">
        {index}. {title}
      </p>
      <p className="service-guidelines-item-body">{body}</p>
    </div>
  );
}

function GuidelineSection({ heading, items, startIndex = 1 }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="service-guidelines-section-title">{heading}</h3>
      <div className="flex flex-col gap-6">
        {items.map((item, i) => (
          <GuidelineBlock
            key={item.title}
            index={startIndex + i}
            title={item.title}
            body={item.body}
          />
        ))}
      </div>
    </div>
  );
}

export default function ServiceGuidelinesModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 py-6 sm:px-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="service-guidelines-modal relative w-full max-w-[1000px] max-h-[min(90vh,1060px)] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-guidelines-modal-title"
      >
        <button
          type="button"
          onClick={onClose}
          className="service-guidelines-modal-close absolute right-4 top-6 sm:right-6 sm:top-12"
          aria-label="Close"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h2 id="service-guidelines-modal-title" className="sr-only">
          Service Guidelines and Disclosure
        </h2>
        <div className="flex flex-col gap-6">
          <GuidelineSection
            heading="Terms & Conditions: Our Service Guidelines"
            items={TERMS_ITEMS}
            startIndex={1}
          />
          <GuidelineSection
            heading="Important Disclosure"
            items={DISCLOSURE_ITEMS}
            startIndex={1}
          />
        </div>
      </div>
    </div>
  );
}