
"use client";

import React from "react";
import {
    ArrowDown,
    BookOpen,
    GraduationCap,
    Lightbulb,
    Microscope,
    UserRound,
    Atom,
    Brain,
    Network,
    Award,
    Sun,
    Leaf,
    FileText,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

/* -------------------------------------------------------
   FACULTY DATA
------------------------------------------------------- */

const qualifications = [
    "DBA – Energy Management",
    "M.Tech – Energy Management Auditing & Lighting",
    "MBA – Power Management",
    "PG Dip. – Renewable Energy",
    "PG Dip. – Environmental Law",
    "B.Tech – Electrical and Electronics Engineering",
];

const keywords = [
    "Solar Photovoltaics",
    "Floating Solar (FSPV)",
    "Bifacial PV",
    "Renewable Energy Systems",
    "Energy Management",
    "Techno-Economic Analysis",
    "Albedo Optimization",
    "Microgrids",
    "Hydrogen Energy",
    "Energy Storage",
    "Sustainability",
    "Climate Change Mitigation",
    "Carbon Emissions",
    "Lifecycle Assessment",
    "Circular Economy",
    "Smart Energy Systems",
    "AI in Energy",
    "Water–Energy Nexus",
    "Clean Energy Transition",
    "Decarbonization",
];

const researchInterests = [
    "Floating Solar Photovoltaic (FSPV) Systems",
    "Bifacial Solar PV and Albedo Optimization",
    "Techno-Economic Analysis of Renewable Energy Systems",
    "Energy Policy and Sustainability Assessment",
    "Microgrids and Distributed Energy Systems",
    "Hydrogen Energy and Energy Storage Technologies",
    "AI Applications in Smart Energy Systems",
    "Energy–Water–Climate Nexus",
    "Carbon Emission Mitigation and Lifecycle Assessment",
    "Circular Economy in Energy Systems",
];

const areasOfInterest = [
    "Energy Management",
    "Energy Optimization",
    "Microgrids",
    "Energy Trilemma",
];

const courses = [
    ["01", "2026", "B. Tech", "VI", "EEE", "POWER SYSTEMS II"],
    ["02", "2026", "B. Tech", "VI", "EEE", "POWER SYSTEMS LAB"],
    ["03", "2026", "B. Tech", "VIII", "EEE", "ENERGY MANAGEMENT"],
    ["04", "2025", "B. Tech", "V", "EEE", "SIGNALS AND SYSTEMS"],
    ["05", "2025", "M. Tech", "I", "PS", "VOLTAGE STABILITY"],
    ["06", "2025", "B. Tech", "VIII", "EEE", "ENERGY MANAGEMENT"],
    ["07", "2025", "B. Tech", "VI", "EEE", "RENEWABLE ENERGY"],
    ["08", "2025", "B. Tech", "IV", "EEE", "ELECTRICAL MACHINES LAB I"],
    ["09", "2024", "B. Tech", "VII", "EEE", "SEMINAR"],
    ["10", "2024", "B. Tech", "IV", "EEE", "ELECTROMAGENTIC THEORY"],
];

/* -------------------------------------------------------
   PUBLICATIONS
------------------------------------------------------- */

const journalArticles = [
    `M. Mathew, A. Thomas, J. Manoj, A. Raj, "Comparative Study of Bifacial and Monofacial Solar PV Modules Across Diverse Albedo Conditions in India's Warm-Humid Tropical Climate", Sustainable Chemistry for Climate Change, Elsevier (Accepted).`,

    `M. Mathew, "Performance Modelling and Comparative Analysis of Bifacial and Monofacial Floating Solar PV Systems on the Malampuzha Reservoir in the Indian State of Kerala", International Journal of Hydrogen Energy, Elsevier, vol. 224, 2026, pp. 1–23.`,

    `M. Mathew, "Resilience in Crisis: COVID-19’s Impact on India's Electricity and EV Sectors from a Techno-Managerial Lens", Next Research, Elsevier, vol. 4, 2026, pp. 1–15.`,

    `E.J. Joy, E. Mathew, A. Thomas, M. Mathew, "The Role of Natural Dyes in Enhancing DSSC Performance: A Comparative Evaluation", Sustainable Chemistry for Climate Change, Elsevier, vol. 7, 2025, pp. 1–10.`,

    `H. Baby, J. Jayakumar, M. Mathew, M.G. Hussein, N.M. Kumar, "Analysis of reactive power loadability and management of flexible alternating current transmission system devices in a distribution grid using whale optimization algorithm", Renewable Power Generation, IET, 2022, pp. 1–15.`,

    `M. Mathew, S. Hossain, S. Saha, S. Mondal, and M. E. Haque, "Sizing Approaches for Solar Photovoltaic-Based Microgrids: A Comprehensive Review", Energy Systems Integration, IET, 2021, pp. 1–27.`,

    `N.M. Kumar, U. Subramaniam, M. Mathew, A. Ajitha, D. Almakhles, "Exergy analysis of thin-film solar PV module in-ground mount, floating, and submerged installation methods", Case Studies in Thermal Engineering, Elsevier, 2020, vol. 21, pp. 1–11.`,

    `P. Gangwar, N. M. Kumar, A. K. Singh, A. Jayakumar, and M. Mathew, "Solar photovoltaic tree and its end-of-life management using thermal and chemical treatments for material recovery", Case Studies in Thermal Engineering, Elsevier, 2019, vol. 14, pp. 1–8.`,

    `N. M. Kumar, R.P. Gupta, M. Mathew, A. Kumar, and N. Singh, "Performance, energy loss, and degradation prediction of roof-integrated crystalline solar photovoltaic system installed in Northern India", Case Studies in Thermal Engineering, Elsevier, 2019, vol. 13, pp. 1–9.`,

    `N. M. Kumar and M. Mathew, "Comparative life-cycle cost and GHG emission analysis of five different water heating systems for residential buildings in Australia", Beni-Suef University Journal of Basic and Applied Sciences, Elsevier, 2018, vol. 7, no. 4, pp. 748–751.`,

    `M. Mathew, N. M. Kumar, and R. P. Kororth, "Outdoor Measurement of Mono and Poly c-Si Modules and Array Characteristics under Varying Load in Hot–Humid Tropical Climate", Materials Today: Proceedings, Elsevier, 2018, vol. 5, no. 2, part 1, pp. 3456–3464.`,

    `N. M. Kumar, M. R. Kumar, P. R. Rejoice, and M. Mathew, "Performance Analysis of 100 kWp Grid Connected Si-poly Photovoltaic System using PVsyst Simulation Tool", Energy Procedia, Elsevier, 2017, vol. 117, pp. 180–189.`,

    `M. Mathew, N. M. Kumar, and M. P. Subeekrishna, "Design and Computational Analysis of Daylight Integrated Energy Efficient Lighting Scheme", International Journal of Earth Sciences and Engineering, vol. 10, no. 1 Special, 2017, pp. 12–17.`,
];

const bookChapters = [
    `M. Mathew, "Energy Management Strategies for Virtual Power Plants: Data-Driven Methods and Operational Frameworks", in Virtual Power Plants and Distributed Energy Systems: Design, Control, and Optimization for a Decarbonized Grid, Wiley, 2026, pp. 1–26. (Accepted)`,

    `M. Mathew, "Load Forecasting and Energy Demand: Models, Influencing Factors, and Applications Across Multiple Time Horizons", in Neural Grid: Artificial Intelligence in Power and Energy Systems, Wiley, 2026, pp. 1–26. (Accepted)`,

    `M. Mathew, and S. Ismail, "Artificial Intelligence Applications in Renewable Energy: Forecasting, Optimization, and Smart Grid Integration", in Neural Grid: Artificial Intelligence in Power and Energy Systems, Wiley, 2026, pp. 1–24. (Accepted)`,

    `M. Mathew, P. Darbha, and S. Ismail, "Artificial Intelligence for Sustainable Energy Policy and Decarbonization: Aligning Technology Innovation with Global Development Goals", in Artificial Intelligence and Machine Learning for Sustainable Power System: Efficiency Decarbonization & Innovation, CRC Press, 2025, pp. 1–31. (Accepted)`,

    `P. Darbha, M. Mathew, H. Niyas, and S. Sundaram, "A Comprehensive Evaluation and SWOT Analysis of Hydrogen Production and Infrastructure", in Hydrogen Fuel Cell Electric Vehicles: Fundamentals, Design, Performance, Applications, and AI-Driven Commercialization, Elsevier, 2026, pp. 25–62.`,

    `M. Mathew, S. Sundaram, and H. Niyas, "Evaluation of the Political, Economic, Social, Technical, Legal, and Environmental (PESTLE) Perspectives of Second Life Electric Vehicle Batteries in India", in A Sustainable Future with E-Mobility: Concepts, Challenges, and Implementations, IGI Global, 2024, vol. 2, pp. 1–30. (Scopus)`,

    `K. P. Pillai, M. Mathew, H. Niyas, and S. Sundaram, "A Comprehensive Analysis of Fuel Cell Powered Electric Vehicles Through the PESTLE Framework", in A Sustainable Future with E-Mobility: Concepts, Challenges, and Implementations, IGI Global, 2024, vol. 2, pp. 1–30. (Scopus)`,
];

const conferenceProceedings = [
    `N. M. Kumar, H. Basha, and M. Mathew, "Evaluating the Life Cycle Cost of LPG Instantaneous, Storage, and Boosted Solar Water Heating Systems in Australia", 7th World Conference on Applied Sciences, Engineering, and Management, 2018, pp. 1–3.`,

    `K.P. Vasudev, M. Mathew, A. Anand, and J. Hossain, "Performance Analysis of a 48 kWp Grid connected Rooftop Photovoltaic System", Fourth International Conference for Convergence in Technology, IEEE, 2018, pp. 1–6.`,

    `A. Sharma, M. Mathew, I. Mitra, and N. Anwer, "Approaches Leading to Different Definitions of Smart Grid: A Review", International Conference on Power Energy, Environment and Intelligent Control, IEEE, 2018, pp. 603–609.`,

    `H. Kaushik, M. Mathew, and J. Hossain, "Comparative Analysis of Green House Gas Emission from Different Vehicular Fuels", International Conference on Power Energy, Environment and Intelligent Control, IEEE, 2018, pp. 704–708.`,

    `A. Negi and M. Mathew, "Study on Sustainable Transportation Fuels Based on Green House Gas Emission Potential", International Conference on Power Energy, Environment and Intelligent Control, IEEE, 2018, pp. 421–425.`,

    `R. Maity, M. Mathew, and J. Hossain, "Increase in Power Production of Rooftop Solar Photovoltaic System using Tracking", International Conference on Power Energy, Environment and Intelligent Control, IEEE, 2018, pp. 416–420.`,

    `N. Kanetkar, L.K. Sreepathi, and M. Mathew, "Evacuated Tube Solar Cooker with Ethylene Glycol as Sensible Heat Storage Medium", International Conference on Power Energy, Environment and Intelligent Control, IEEE, 2018, pp. 331–337.`,

    `M. O. Dioha, A. Kumar, M. Mathew, and J. Hossain, "Comparative Performance Analysis of Different Silicon-based Photovoltaic Technologies in Nigeria", International Conference on Power Energy, Environment and Intelligent Control, IEEE, 2018, pp. 581–587.`,

    `M. O. Dioha, N. V. Emodi, M. Mathew, and E. C. Dioha, "Techno-Economic Feasibility of Domestic Solar Water Heating System in Nigeria", International Conference on Power Energy, Environment and Intelligent Control, IEEE, 2018, pp. 54–60.`,

    `S. Subramaniyan, M. Mathew, and J. Hossain, "Renewable Energy Capacity Value Estimation using Peak Period Method in Rajasthan", International Conference for Convergence in Technology, IEEE, 2018, pp. 1–6.`,

    `S. Subramaniyan, M. Mathew, J. Hossain, and A. Kumar, "Capacity Value Estimation of Renewable Energy in Maharashtra using Peak Period Method", International Conference for Convergence in Technology, IEEE, 2018, pp. 1–6.`,

    `S. Gayas, M. A. Wagay, and M. Mathew, "Feasibility Assessment of Small Wind Turbines Based on Wind Energy Density", International Conference for Convergence in Technology, IEEE, 2018, pp. 1–5.`,

    `M. Mathew and J. Hossain, "Analysis of a Grid Connected Solar Photovoltaic System with Different PV Technologies", International Conference on Circuits and Systems, IEEE, 2017, pp. 264–269.`,

    `M. Mathew, S. G. Kini, and E. P. M. Shafeeque, "Energy Analysis and Load Reduction Strategies for a Low-Rise Building in Composite Climate of India", International Conference on Circuits and Systems, IEEE, 2017, pp. 245–250.`,

    `S. N. Kumar, M. Mathew, N. Karthikeyan, and J. Hossain, "Development of Permanent Magnet Axial Flux Generator for Small Wind Turbines", International Conference on Circuits and Systems, IEEE, 2017, pp. 43–48.`,

    `M. Mathew and S. G. Kini, "Daylight Analysis and Enhancing Strategies for a Low-Rise Office Building in Composite Climate of India", International Conference on Circuits and Systems, IEEE, 2017, pp. 21–25.`,

    `V. Muralikrishnan, S. Adarsh, and M. Mathew, "Error Minimization of an Angle Sensor using LabVIEW Based Calibration", International Conference on Intelligent Computing, Instrumentation and Control Technologies, IEEE, 2017, pp. 1308–1311.`,

    `Y. K. Sharma, M. Mathew, and K. Yanamandram, "Enhancement of the Biogas System Application Using Solar Photovoltaic and IoT Based Automation", International Conference on Intelligent Computing, Instrumentation and Control Technologies, IEEE, 2017, pp. 851–855.`,

    `M. Mathew, Y. K. Sharma, and M. A. Magry, "Design and Analysis of Solar Photovoltaic Based Coal Mine Reclamation in India", International Conference on Intelligent Computing, Instrumentation and Control Technologies, IEEE, 2017, pp. 372–375.`,

    `A. M. Johnson, K. R. Shailesh, and M. Mathew, "Energy Efficient Lighting Design for a Food Processing Industry Located at Composite Climate of India", International Conference on Circuits Power and Computing Technologies, IEEE, 2017, pp. 1–5.`,

    `B. Paul, V. Kamath, and M. Mathew, "Economic Analysis of an Energy Efficient LED Based Lighting Scheme for a Pharmaceutical Industry", International Conference on Innovations in Power and Advanced Computing Technologies, IEEE, 2017, pp. 1–7.`,

    `P. S. Junaidh, A. Vijay, and M. Mathew, "Power Enhancement of Solar Photovoltaic Module using Micro-climatic Strategies in Warm-Humid Tropical Climate", International Conference on Innovations in Power and Advanced Computing Technologies, IEEE, 2017, pp. 1–6.`,

    `B. Paul, V. Kamath, and M. Mathew, "Lighting Audit and Energy Efficient LED Based Lighting Scheme for a Pharmaceutical Industry", International Conference on Innovations in Power and Advanced Computing Technologies, IEEE, 2017, pp. 1–5.`,

    `M. Mathew, V. P. F. Ali, M. K. Yasir, and K. Shibiyas, "Occupant Comfort Analysis of an Educational Building Located in Warm-Humid Tropical Climate", International Conference on Innovations in Power and Advanced Computing Technologies, IEEE, 2017, pp. 1–5.`,

    `A. Vijay, M. Mathew, and P.K. Rohith, "Development of an Economical Digital Control Method for a Continuously Running Conveyor Belt", International Conference on Inventive Systems and Control, IEEE, 2017, pp. 711–715.`,

    `B. Paul, M. Mathew, and S. G. Patil, "Modelling and Thermal Analysis of Honey Comb Heat Sink for LEDs in Street Lighting Applications", International Conference on Inventive Systems and Control, IEEE, 2017, pp. 706–710.`,

    `M. Mathew and S. G. Kini, "Daylight Analysis of a Typical Low-Rise Office Building for Different Climate Zones of India", International Conference on Energy Efficiency Technologies for Sustainability, IEEE, 2016, pp. 549–553.`,

    `D. Jose, M. Mathew, and A. Krishnan, "Weather Dependency of Electricity Demand: A Case Study in Warm Humid Tropical Climate", International Conference of Electrical Energy Systems, IEEE, 2016, pp. 102–105.`,

    `M. Mathew, F. F. Nellissery, A. Anand, A. Varghese, and S. K. Panoli, "Development of a Small-Scale Power Generation System using Rooftop Ventilator", Student Conference on Electrical, Electronics and Computer Science, IEEE, 2016, pp. 1–5.`,

    `M. Mathew and Siddhartha, "Analysis of Outdoor Thermal Comfort in Warm and Humid Tropical Climate", International Conference on Emerging Trends in Engineering, Technology, and Science, IEEE, 2016, pp. 1–6.`,

    `M. Mathew, S. G. Kini, and A. Gupta, "Seasonal Daylight Analysis of a Mid-Rise Office Building Located in Composite Climate", 8th National Conference on Advanced Energy Conversion Technologies, AECT, 2016, pp. 1–4.`,
];

const publications = [
    ...journalArticles.map((item, index) => [
        "Journal Article",
        String(index + 1).padStart(2, "0"),
        index === 0 ? "Accepted" : ["2026", "2026", "2025", "2022", "2021", "2020", "2019", "2019", "2018", "2018", "2017", "2017"][index],
        item,
    ]),
    ...bookChapters.map((item, index) => [
        "Book Chapter",
        String(index + 14).padStart(2, "0"),
        ["2026", "2026", "2026", "2025", "2026", "2024", "2024"][index],
        item,
    ]),
    ...conferenceProceedings.map((item, index) => [
        "Conference",
        String(index + 21).padStart(2, "0"),
        index < 12 ? "2018" : index < 26 ? "2017" : "2016",
        item,
    ]),
];

const profileSections = [
    { id: "about", label: "About Me" },
    { id: "research", label: "Research" },
    { id: "courses", label: "Courses" },
    { id: "publications", label: "Publications" },
    { id: "books", label: "Books" },
    { id: "researcher-profiles", label: "Researcher Profiles" },
];

/* -------------------------------------------------------
   REUSABLE COMPONENTS
------------------------------------------------------- */

function SectionHeading({
    number,
    eyebrow,
    title,
    description,
}: {
    number: string;
    eyebrow: string;
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="text-[11px] font-medium tracking-[0.18em] text-[#927B4D]">
                    {number}
                </span>
                <span className="h-px w-8 bg-[#D2B87C]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#927B4D]">
                    {eyebrow}
                </span>
            </div>

            <h2 className="font-serif text-2xl font-normal leading-tight text-[#20235A] sm:text-3xl">
                {title}
            </h2>

            {description && (
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#69666B]">
                    {description}
                </p>
            )}

            <div className="mt-5 h-[2px] w-12 bg-[#D2B87C]" />
        </div>
    );
}

function DetailItem({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="border-b border-[#EAE4D9] py-4 last:border-b-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#927B4D]">
                {label}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-[#393947]">
                {value}
            </p>
        </div>
    );
}

function DataTable({
    headers,
    rows,
    emptyMessage,
}: {
    headers: string[];
    rows: string[][];
    emptyMessage?: string;
}) {
    return (
        <div className="overflow-hidden border border-[#E6DFD3] bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-left">
                    <thead>
                        <tr className="bg-[#20235A]">
                            {headers.map((header) => (
                                <th
                                    key={header}
                                    className="px-4 py-4 text-[9px] font-medium uppercase tracking-[0.13em] text-[#E5D4A9]"
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {rows.length > 0 ? (
                            rows.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className={`border-b border-[#EEE9E0] last:border-b-0 ${rowIndex % 2 === 0
                                            ? "bg-white"
                                            : "bg-[#FAF8F4]"
                                        }`}
                                >
                                    {row.map((cell, cellIndex) => (
                                        <td
                                            key={cellIndex}
                                            className={`whitespace-pre-line px-4 py-4 text-xs leading-6 text-[#55535B] ${cellIndex === 0
                                                    ? "text-[#927B4D]"
                                                    : ""
                                                }`}
                                        >
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={headers.length}
                                    className="px-5 py-10 text-center text-sm leading-7 text-[#77747A]"
                                >
                                    {emptyMessage ||
                                        "No details have been provided."}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function ProfileCard({
    icon,
    label,
    value,
    href,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    href?: string;
}) {
    const content = (
        <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-[#927B4D]">
                {icon}
            </div>

            <div className="min-w-0">
                <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#927B4D]">
                    {label}
                </p>
                <p className="mt-1 break-words text-sm leading-6 text-[#393947]">
                    {value}
                </p>
            </div>
        </div>
    );

    if (href) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#E6DFD3] bg-[#FAF7F2] p-6 transition-colors hover:border-[#C9B47F] sm:p-7"
            >
                {content}
            </a>
        );
    }

    return (
        <div className="border border-[#E6DFD3] bg-[#FAF7F2] p-6 sm:p-7">
            {content}
        </div>
    );
}

/* -------------------------------------------------------
   PAGE
------------------------------------------------------- */

export default function MobiMathewFacultyPage() {
    return (
        <>
            <SiteHeader />

            {/* PROFILE HERO */}
            <section className="relative isolate overflow-hidden bg-[#20235A]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#20235A] via-[#20235A] to-[#171A43]" />

                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#D2B87C]/15" />
                <div className="pointer-events-none absolute -right-6 -top-6 h-52 w-52 rounded-full border border-[#D2B87C]/15" />
                <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full border border-white/5" />

                <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:pb-20 lg:pt-24">
                    <div className="flex items-center gap-3">
                        <span className="h-px w-10 bg-[#D2B87C]" />
                        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#D2B87C]">
                            Faculty Profile
                        </p>
                    </div>

                    <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_280px] lg:items-end">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                                Department of Electrical and Electronics Engineering
                            </p>

                            <h1 className="mt-4 max-w-4xl font-serif text-4xl font-normal leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">
                                Dr. Mobi Mathew
                                <span className="mt-3 block text-2xl italic text-[#D2B87C] sm:text-3xl">
                                    C. Eng. (I)
                                </span>
                            </h1>

                            <p className="mt-4 font-serif text-xl italic text-[#D2B87C] sm:text-2xl">
                                Assistant Professor
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                {qualifications.map((qualification) => (
                                    <span
                                        key={qualification}
                                        className="border border-white/20 px-4 py-2 text-[10px] tracking-wide text-white/80"
                                    >
                                        {qualification}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-8 flex items-center gap-3">
                                <span className="h-px w-10 bg-[#D2B87C]" />
                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                                    NCERC Unique ID: 1951
                                </span>
                            </div>
                        </div>

                        {/* ACADEMIC PROFILE PANEL */}
                        <div className="border border-[#D2B87C]/35 bg-white/[0.04] p-6 backdrop-blur-sm">
                            <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#D2B87C]">
                                Academic Profile
                            </p>

                            <div className="mt-5 space-y-5">
                                <div className="flex items-center gap-3">
                                    <GraduationCap
                                        size={19}
                                        className="shrink-0 text-[#D2B87C]"
                                        strokeWidth={1.5}
                                    />
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">
                                            Qualifications
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-white/90">
                                            DBA, M.Tech, MBA, PG Diplomas, B.Tech
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Microscope
                                        size={19}
                                        className="shrink-0 text-[#D2B87C]"
                                        strokeWidth={1.5}
                                    />
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">
                                            Research Focus
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-white/90">
                                            Sustainable Energy Systems
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Sun
                                        size={19}
                                        className="shrink-0 text-[#D2B87C]"
                                        strokeWidth={1.5}
                                    />
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">
                                            Specialisation
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-white/90">
                                            Solar PV, Microgrids and Energy Management
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <BookOpen
                                        size={19}
                                        className="shrink-0 text-[#D2B87C]"
                                        strokeWidth={1.5}
                                    />
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">
                                            Publications
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-white/90">
                                            51 Listed Contributions
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <a
                                href="#about"
                                className="mt-7 flex items-center justify-between border-t border-white/15 pt-4 text-[9px] font-medium uppercase tracking-[0.16em] text-[#D2B87C] transition-colors hover:text-white"
                            >
                                Explore Profile
                                <ArrowDown size={15} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D2B87C]" />
            </section>

            <main className="bg-white [&_p]:text-justify">

                {/* Add your existing EEE Department Navigation component here */}

                {/* PROFILE NAVIGATION */}
                <div className="border-b border-[#EAE4D9] bg-white">
                    <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 py-4 sm:px-8 lg:px-12">
                        {profileSections.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                className="shrink-0 text-[9px] font-medium uppercase tracking-[0.13em] text-[#77747A] transition-colors hover:text-[#927B4D]"
                            >
                                {section.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* ABOUT SECTION */}
                <section
                    id="about"
                    className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_310px] lg:gap-16">
                        <div>
                            <SectionHeading
                                number="01"
                                eyebrow="Introduction"
                                title="About Dr. Mobi Mathew"
                                description="Academic background, professional experience and research contributions."
                            />

                            <div className="space-y-5 text-sm leading-8 text-[#55535B]">
                                <p>
                                    Dr. Mobi Mathew is a Chartered Engineer
                                    (India) and academic specializing in
                                    sustainable energy systems, with a focus
                                    on solar photovoltaics, floating solar
                                    technologies, microgrids, and energy
                                    policy. He currently serves as Assistant
                                    Professor in Electrical and Electronics
                                    Engineering and is the Co-Founder of the
                                    Hariterde International Council of
                                    Circular Economy Research (HICCER).
                                </p>

                                <p>
                                    With over a decade of experience in
                                    teaching and research across institutions
                                    including Deakin University (Australia),
                                    TERI University, New Delhi, and RGIPT,
                                    Bengaluru, his work integrates
                                    engineering, economics, and
                                    sustainability. He has authored over 50
                                    peer-reviewed publications with nearly
                                    1000 citations and actively contributes
                                    as a reviewer for leading journals from
                                    Elsevier, IEEE, and Springer.
                                </p>

                                <p>
                                    His research emphasizes techno-economic
                                    analysis, sustainability assessment, and
                                    innovative renewable energy solutions
                                    aligned with global decarbonization goals
                                    and circular economy principles.
                                </p>
                            </div>
                        </div>

                        <aside className="h-fit border border-[#E4DCCE] bg-white p-6">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center bg-[#F5F0E6] text-[#927B4D]">
                                    <UserRound size={19} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <p className="font-serif text-lg text-[#20235A]">
                                        Professional Details
                                    </p>
                                    <p className="text-[9px] uppercase tracking-[0.13em] text-[#927B4D]">
                                        Faculty Information
                                    </p>
                                </div>
                            </div>

                            <DetailItem
                                label="Designation"
                                value="Assistant Professor"
                            />

                            <DetailItem
                                label="Department"
                                value="Electrical and Electronics Engineering"
                            />

                            <DetailItem
                                label="Professional Qualification"
                                value="Chartered Engineer (India)"
                            />

                            <DetailItem
                                label="NCERC Unique ID"
                                value="1951"
                            />

                            <DetailItem
                                label="Area of Interest"
                                value="Energy Management, Energy Optimization, Microgrids, Energy Trilemma"
                            />

                            <DetailItem
                                label="Professional Association"
                                value="Co-Founder, Hariterde International Council of Circular Economy Research (HICCER)"
                            />
                        </aside>
                    </div>
                </section>

                {/* RESEARCH SECTION */}
                <section
                    id="research"
                    className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="02"
                            eyebrow="Academic Exploration"
                            title="Research Interests"
                            description="Research focus and areas of specialisation in renewable energy, sustainable energy systems and energy management."
                        />

                        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                            <div className="border-l-2 border-[#D2B87C] pl-6">
                                <div className="flex items-center gap-3">
                                    <Microscope
                                        size={19}
                                        className="text-[#927B4D]"
                                        strokeWidth={1.5}
                                    />
                                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">
                                        Research Specialisation
                                    </p>
                                </div>

                                <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-[#20235A] sm:text-3xl">
                                    Sustainable Energy Systems, Solar Photovoltaics and Energy Management
                                </h3>

                                <p className="mt-5 text-sm leading-8 text-[#55535B]">
                                    His research emphasizes techno-economic
                                    analysis, sustainability assessment, and
                                    innovative renewable energy solutions
                                    aligned with global decarbonization goals
                                    and circular economy principles.
                                </p>

                                <div className="mt-7">
                                    <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">
                                        Research Interests
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {researchInterests.map((item) => (
                                            <span
                                                key={item}
                                                className="border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-xs text-[#55535B]"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="border border-[#E8E1D5] bg-[#FAF7F2] p-6 sm:p-8">
                                <div className="flex items-center gap-3">
                                    <Lightbulb
                                        size={20}
                                        className="text-[#927B4D]"
                                        strokeWidth={1.5}
                                    />
                                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">
                                        Areas of Interest
                                    </p>
                                </div>

                                <div className="mt-6 space-y-0">
                                    {areasOfInterest.map((item, index) => (
                                        <div
                                            key={item}
                                            className="flex items-start gap-4 border-b border-[#E6DFD3] py-4 last:border-b-0"
                                        >
                                            <span className="pt-0.5 text-[10px] tracking-wider text-[#927B4D]">
                                                0{index + 1}
                                            </span>
                                            <p className="text-sm leading-6 text-[#55535B]">
                                                {item}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* KEYWORDS */}
                        <div className="mt-10 border-t border-[#EAE4D9] pt-7">
                            <div className="mb-4 flex items-center gap-3">
                                <Network
                                    size={17}
                                    className="text-[#927B4D]"
                                    strokeWidth={1.5}
                                />
                                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">
                                    Research Keywords
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-x-7 gap-y-3">
                                {keywords.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-2"
                                    >
                                        <span className="h-1.5 w-1.5 bg-[#D2B87C]" />
                                        <span className="text-sm text-[#55535B]">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* COURSES SECTION */}
                <section
                    id="courses"
                    className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="03"
                            eyebrow="Teaching Contributions"
                            title="Courses Handled"
                            description="Courses and subjects handled across undergraduate and postgraduate programmes."
                        />

                        <DataTable
                            headers={[
                                "Sl. No.",
                                "Year",
                                "Stream",
                                "Sem",
                                "Branch",
                                "Subject",
                            ]}
                            rows={courses}
                        />
                    </div>
                </section>

                {/* PUBLICATIONS SECTION */}
                <section
                    id="publications"
                    className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="04"
                            eyebrow="Research Contributions"
                            title="Publications – Conference / Journal Details"
                            description="Journal articles, scholarly book chapters and conference proceedings."
                        />

                        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:max-w-2xl">
                            <div className="border border-[#E6DFD3] bg-[#FAF7F2] p-5">
                                <p className="font-serif text-3xl font-normal text-[#20235A]">
                                    51
                                </p>
                                <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-[#927B4D]">
                                    Total Contributions
                                </p>
                            </div>

                            <div className="border border-[#E6DFD3] bg-[#FAF7F2] p-5">
                                <p className="font-serif text-3xl font-normal text-[#20235A]">
                                    13
                                </p>
                                <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-[#927B4D]">
                                    Journal Articles
                                </p>
                            </div>

                            <div className="border border-[#E6DFD3] bg-[#FAF7F2] p-5">
                                <p className="font-serif text-3xl font-normal text-[#20235A]">
                                    07
                                </p>
                                <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-[#927B4D]">
                                    Book Chapters
                                </p>
                            </div>
                        </div>

                        <DataTable
                            headers={[
                                "Category",
                                "Sl. No.",
                                "Year",
                                "Title of Paper / Conference / Journal Details",
                            ]}
                            rows={publications}
                        />
                    </div>
                </section>

                {/* BOOKS SECTION */}
                <section
                    id="books"
                    className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="05"
                            eyebrow="Academic Contributions"
                            title="Books"
                            description="Book publications and academic contributions."
                        />

                        <DataTable
                            headers={["Sl. No.", "Book Details"]}
                            rows={[]}
                            emptyMessage="No separate book publication details have been provided. Book chapters are listed under Publications."
                        />
                    </div>
                </section>

                {/* RESEARCHER PROFILES */}
                <section
                    id="researcher-profiles"
                    className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="06"
                            eyebrow="Academic Identity"
                            title="Researcher Profiles"
                            description="Research identifiers and academic profiles associated with Dr. Mobi Mathew."
                        />

                        <div className="grid gap-5 md:grid-cols-2">
                            <ProfileCard
                                icon={<Award size={19} strokeWidth={1.5} />}
                                label="Researcher ID"
                                value="0000-0002-3664-3257"
                            />

                            <ProfileCard
                                icon={<Atom size={19} strokeWidth={1.5} />}
                                label="NCERC Unique ID"
                                value="1951"
                            />

                            <ProfileCard
                                icon={<GraduationCap size={19} strokeWidth={1.5} />}
                                label="ORCID Profile"
                                value="0000-0002-3664-3257"
                                href="https://orcid.org/0000-0002-3664-3257"
                            />

                            <ProfileCard
                                icon={<Brain size={19} strokeWidth={1.5} />}
                                label="Google Scholar Profile"
                                value="View Google Scholar Profile"
                                href="https://scholar.google.com/citations?user=QMCa7dUAAAAJ&hl=en"
                            />
                        </div>
                    </div>
                </section>
            </main>

            <FooterSection />
        </>
    );
}
