
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question:
            "Why is Nehru College of Engineering and Research Centre considered one of the best colleges for MCA in Kerala?",
        answer:
            "Nehru College of Engineering and Research Centre (NCERC) is regarded as one of the best colleges for MCA in Kerala due to its industry-aligned curriculum, experienced faculty, strong academic ecosystem, and focus on practical learning. The MCA program emphasizes emerging technologies, hands-on projects, and career-oriented training, preparing students for both industry and higher studies.",
    },
    {
        question:
            "What makes the MCA program at NCERC stand out among MCA colleges in South India?",
        answer:
            "The MCA program at NCERC stands out among MCA colleges in South India for its blend of academic excellence and industry exposure. With modern computer labs, value-added certification courses, internships, and placement support, NCERC ensures students gain real-world skills demanded by top IT companies.",
    },
    {
        question:
            "What career opportunities are available after completing MCA from Nehru College of Engineering and Research Centre?",
        answer:
            "Graduates of the MCA program at NCERC have excellent career opportunities in software development, data analytics, cloud computing, cybersecurity, testing, and IT consulting. Many students are placed in reputed companies, while others pursue higher education or entrepreneurship, making NCERC a preferred choice for MCA aspirants in Kerala.",
    },
    {
        question:
            "Does NCERC provide placement support for MCA students?",
        answer:
            "Yes, Nehru College of Engineering and Research Centre offers dedicated placement and training support for MCA students. Regular aptitude training, technical workshops, soft-skills development, and campus recruitment drives help students secure placements in leading IT firms, reinforcing NCERC’s reputation as a top MCA college in Kerala.",
    },
    {
        question:
            "Is Nehru College of Engineering and Research Centre a good choice for students from outside Kerala?",
        answer:
            "Absolutely. NCERC attracts students from across South India due to its quality education, safe campus environment, affordable fee structure, and excellent academic support. This makes it a strong option for students looking for the best MCA college in South India with a holistic learning experience.",
    },
];

export default function McaFaq() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section className="relative overflow-hidden bg-[#F5F1E9] px-6 py-16 sm:px-10 md:py-20 lg:px-16">
            <div className="mx-auto max-w-[1440px]">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

                    {/* LEFT INTRODUCTION */}
                    <div className="lg:sticky lg:top-28 lg:h-fit">
                        <div className="mb-6 flex items-center gap-4">
                            <span className="h-px w-10 bg-[#8F7746]" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                Need to Know
                            </span>
                        </div>

                        <h2 className="font-serif text-[38px] leading-[1.08] tracking-[-0.025em] text-[#20235A] sm:text-[46px] lg:text-[54px]">
                            Frequently Asked
                            <span className="block italic text-[#8F7746]">
                                Questions
                            </span>
                        </h2>

                        <p className="mt-7 max-w-md text-[14px] leading-8 text-[#625E59] sm:text-[15px]">
                            Find answers to common questions about the MCA
                            programme at Nehru College of Engineering and
                            Research Centre, including academics, career
                            opportunities, placements and student experience.
                        </p>

                        <div className="mt-9 flex items-center gap-4 border-t border-[#D8CFBF] pt-6">
                            <span className="font-serif text-4xl text-[#8F7746]">
                                05
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20235A]">
                                    Common Questions
                                </p>
                                <p className="mt-1 text-xs text-[#827B71]">
                                    About the MCA programme
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT FAQ ACCORDION */}
                    <div className="border-t border-[#D8CFBF]">
                        {faqs.map((faq, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <div
                                    key={index}
                                    className="border-b border-[#D8CFBF]"
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveIndex(
                                                isOpen ? null : index
                                            )
                                        }
                                        aria-expanded={isOpen}
                                        aria-controls={`mca-faq-answer-${index}`}
                                        className="group flex w-full items-start justify-between gap-6 py-6 text-left sm:py-7"
                                    >
                                        <div className="flex items-start gap-5">
                                            <span
                                                className={`pt-1 text-[11px] font-semibold tracking-wider transition-colors ${isOpen
                                                        ? "text-[#8F7746]"
                                                        : "text-[#AAA18F]"
                                                    }`}
                                            >
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0"
                                                )}
                                            </span>

                                            <span
                                                className={`font-serif text-[17px] font-medium leading-7 transition-colors sm:text-[19px] ${isOpen
                                                        ? "text-[#8F7746]"
                                                        : "text-[#20235A] group-hover:text-[#8F7746]"
                                                    }`}
                                            >
                                                {faq.question}
                                            </span>
                                        </div>

                                        <span
                                            className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen
                                                    ? "rotate-180 border-[#20235A] bg-[#20235A] text-[#D2B87C]"
                                                    : "border-[#D8CFBF] text-[#8F7746] group-hover:border-[#8F7746]"
                                                }`}
                                        >
                                            <ChevronDown size={17} />
                                        </span>
                                    </button>

                                    <div
                                        id={`mca-faq-answer-${index}`}
                                        hidden={!isOpen}
                                    >
                                        <div className="pb-7 pl-9 sm:pl-10">
                                            <p className="max-w-2xl text-[13px] leading-8 text-[#625E59] sm:text-[14px]">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
