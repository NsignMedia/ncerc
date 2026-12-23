
import type { Metadata } from "next";
import { asset } from "@/lib/asset";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

export const metadata: Metadata = {
    title: "Engineering College Thrissur| Top Engineering Colleges in Palakkad- NCERC",
    description:
        "NCERC is one of the Top Engineering Colleges in Thrissur, Palakkad. NCERC is a Best Self Financing College in Thrissur currently running the B.Tech courses with the branches of Mechatronics Engineering, Computer Science Engineering, Electronics & Communication Engineering, Electrical & Computer Engineering, Mechanical Engineering and the M.Tech courses with the branches of Computer Science Engineering, Cyber Security, Energy Systems and VLSI Design",
    keywords: [
        "engineering colleges thrissur",
        "engineering colleges in thrissur",
        "private engineering colleges in thrissur",
        "top engineering colleges in thrissur",
        "Nehru College of Engineering and Research Centre thrissur",
        "NCERC thrissur",
        "Nehru College  thrissur",
        "Nehru College of Engineering  thrissur",
    ],
    robots: "index, follow",
};

export default function ControllerOfExaminationPage() {
    const imageSrc = asset("/documents/academics/Dr-Rammohan-S.jpeg");

    return (
        <>
            {/* Google Tag Manager */}
            <script
                dangerouslySetInnerHTML={{
                    __html: `
                        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                        })(window,document,'script','dataLayer','GTM-KHFNKNZ');
                    `,
                }}
            />

            {/* Google Tag Manager (noscript) */}
            <noscript>
                <iframe
                    src="https://www.googletagmanager.com/ns.html?id=GTM-KHFNKNZ"
                    height="0"
                    width="0"
                    style={{ display: "none", visibility: "hidden" }}
                />
            </noscript>

            <SiteHeader />

            <main>
                {/* Page Title */}
                <section className="page-title-block">
                    <div className="container">
                        <div className="row m-0">
                            <h3>Controller of Examination</h3>
                        </div>
                    </div>
                </section>

                {/* Controller Profile */}
                <section className="bg-[#fbfaf7] px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-10 text-center sm:mb-12">
                            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#a68b50]">
                                Academic Administration
                            </span>

                            <h1 className="text-2xl font-bold tracking-tight text-[#20235A] sm:text-3xl lg:text-4xl">
                                Controller of Examination
                            </h1>

                            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#D2B87C]" />
                        </div>

                        <div className="mx-auto grid max-w-4xl items-center overflow-hidden rounded-2xl border border-[#e8e4da] bg-white shadow-[0_15px_50px_rgba(32,35,90,0.08)] md:grid-cols-2">
                            {/* Profile Image */}
                            <div className="flex items-center justify-center bg-[#f1efe9] p-6 sm:p-10">
                                <div className="w-full max-w-[340px] overflow-hidden rounded-xl bg-white shadow-md">
                                    <img
                                        src={imageSrc}
                                        alt="Dr. Rammohan S - Controller of Examination"
                                        className="block h-auto w-full object-contain"
                                        style={{ maxHeight: "480px" }}
                                    />
                                </div>
                            </div>

                            {/* Profile Details */}
                            <div className="flex flex-col items-center justify-center px-6 py-10 text-center sm:px-10 md:items-start md:text-left">
                                <span className="mb-4 inline-block rounded-full bg-[#f5f0e3] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#80672f]">
                                    Examination Cell
                                </span>

                                <h2 className="text-2xl font-bold leading-tight text-[#20235A] sm:text-3xl">
                                    Dr. Rammohan S
                                </h2>

                                <div className="my-5 h-1 w-14 rounded-full bg-[#D2B87C]" />

                                <h3 className="text-base font-semibold text-[#34364f] sm:text-lg">
                                    Controller of Examination
                                </h3>

                                <p className="mt-3 max-w-sm text-sm leading-7 text-gray-600 sm:text-base">
                                    Professor, Department of Mechatronics
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <FooterSection />
        </>
    );
}
