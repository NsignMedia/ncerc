"use client";

import React, { useEffect, useState } from "react";
import {
    ArrowUpRight,
    ChevronRight,
    ClipboardCheck,
    FileCheck2,
    FileText,
    ShieldCheck,
    Sparkles,
    X,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";
import Link from "next/link";

type DocumentItem = {
    title: string;
    href: string;
};

type ResourceSection = {
    title: string;
    documents: DocumentItem[];
};

type Resource = {
    id: string;
    title: string;
    description: string;
    href: string;
    icon: typeof FileText;
    category: string;
    documents?: DocumentItem[];
    sections?: ResourceSection[];
};

const d = (title: string, href: string): DocumentItem => ({ title, href });

const iqacDocuments: DocumentItem[] = [
    d("C-8241", asset("/documents/iqac/naac-iqac/iqac/C-8241-.pdf")),
    d("EOA Report_2018-19 NCERC", asset("/documents/iqac/naac-iqac/iqac/EOA Report_2018-19 NCERC.pdf")),
    d("IIQA Undertaking", asset("/documents/iqac/naac-iqac/iqac/IIQA_Undertaking.pdf")),
    d("IQAC (Member formation and Meeting minutes)", asset("/documents/iqac/naac-iqac/IQAC (Member formation and Meeting minutes).pdf")),
    d("NCERC RTI", asset("/documents/iqac/naac-iqac/iqac/NCERC RTI.pdf")),
    d("Provisional Order_81 NCERC 2018-19", asset("/documents/iqac/naac-iqac/iqac/Provisionalorder_81 NCERC 2018-19.pdf")),
    d("IIQA", asset("/documents/iqac/naac-iqac/iqac/IIQA.pdf")),
    d("ATR of 30th IQAC Meeting", asset("/documents/iqac/naac-iqac/iqac/ATR of 30 th IQAC meeting.pdf")),
    d("ATR of 32nd IQAC Meeting", asset("/documents/iqac/naac-iqac/iqac/ATR of 32nd IQAC meeting.pdf")),
    d("ATR of 33rd IQAC Meeting", asset("/documents/iqac/naac-iqac/iqac/ATR of 33rd IQAC meeting.pdf")),
    d("IQAC 30th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/IQAC 30th Meeting Minutes.pdf")),
    d("IQAC 31st Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/IQAC 31st meeting ATR.pdf")),
    d("IQAC 31st Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/IQAC 31st Meeting Minutes.pdf")),
    d("IQAC 32nd Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/IQAC 32nd meeting minutes.pdf")),
    d("IQAC 33rd Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/33rd meeting minutes of IQAC.pdf")),
    d("IQAC 34th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/34th meeting minutes of IQAC.pdf")),
    d("IQAC 34th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/34th IQAC meeting ATR.pdf")),
    d("IQAC 35th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/35th IQAC meeting minutes.pdf")),
    d("IQAC 35th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/IQAC 35th MEETING ATR.pdf")),
    d("IQAC 36th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/IQAC 36th MEETING MINUTES.pdf")),
    d("IQAC 36th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/IQAC 36th Meeting ATR.pdf")),
    d("IQAC 37th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/IQAC 37th Meeting Minutes.pdf")),
    d("IQAC 37th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/IQAC 37th MEETING ATR.pdf")),
    d("IQAC 38th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/IQAC 38th MEETING MINUTES.pdf")),
    d("IQAC 38th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/IQAC 38th MEETING ATR.pdf")),
    d("IQAC 39th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/IQAC 39th MEETING MINUTES.pdf")),
    d("IQAC 39th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/39th ATR.pdf")),
    d("IQAC 40th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/40th MOM.pdf")),
    d("IQAC 40th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/40th ATR.pdf")),
    d("IQAC 41st Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/41st mom.pdf")),
    d("IQAC 41st Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/41 atr.pdf")),
    d("IQAC 42nd Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/42 MOM.pdf")),
    d("IQAC 42nd Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/42 atr.pdf")),
    d("IQAC 43rd Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/43 mom.pdf")),
    d("IQAC 43rd Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/43-atr.pdf")),
    d("IQAC 44th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/44th MEETING MINUTES.pdf")),
    d("IQAC 44th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/44th ATR.pdf")),
    d("IQAC 45th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/45th MOm signed.pdf")),
    d("IQAC 45th Meeting ATR", asset("/documents/iqac/naac-iqac/iqac/Action Taken Report 45.pdf")),
    d("IQAC 46th Meeting Minutes", asset("/documents/iqac/naac-iqac/iqac/46th mom.pdf")),
];

const aqarDocuments: DocumentItem[] = [
    d("NCERC NAAC AQAR 2020-21", asset("/documents/iqac/naac-iqac/aqar/AQAR+15-16+KLCOGN20026.NehruCollegeOfEngineeringAndResearchCentre.Kerala.pdf")),
    d("AQAR 2019-20", asset("/documents/iqac/naac-iqac/aqar/AQAR-2019-20.pdf")),
    d("AQAR 18-19", asset("/documents/iqac/naac-iqac/aqar/aqar 18-19.pdf")),
    d("AQAR 15-16 KLCOGN20026. NCERC", asset("/documents/iqac/naac-iqac/aqar/AQAR+15-16+KLCOGN20026.NehruCollegeOfEngineeringAndResearchCentre.Kerala.pdf")),
    d("AQAR 16-17 - NAAC Track ID KLCOGN20026", asset("/documents/iqac/naac-iqac/aqar/AQAR 16-17- NAAC Track ID  KLCOGN20026.docx")),
    d("AQAR 17-18 - NAAC Track ID KLCOGN20026", asset("/documents/iqac/naac-iqac/aqar/AQAR 17-18 - NAAC Track ID  KLCOGN20026 (1).docx")),
];

const aqar2020Documents: DocumentItem[] = [
    d("Approval Process Handbook_2021-22 (Revised)", asset("/documents/iqac/naac-iqac/aqar+2020-2021/Approval Process Handbook_2021-22 (Revised).pdf")),
    d("NCERC Annual Report 2020-21", asset("/documents/iqac/naac-iqac/aqar+2020-2021/NCERC Annual Report 2020-21.pdf")),
    d("Reservation Category 2020-21", asset("/documents/iqac/naac-iqac/aqar+2020-2021/Reservation Category 2020-21.pdf")),
    d("1.1.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/1.1.1_AQAR_2020-2021.pdf")),
    d("1.1.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/1.1.2_AQAR_2020-21.pdf")),
    d("1.3.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/1.3.2.xlsx")),
    d("1.3.2 Electrical Electronics Engg", asset("/documents/iqac/naac-iqac/aqar+2020-2021/ElectricalElectronicsEngg-1.3.2.zip")),
    d("1.3.3 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/1.3.3.xlsx")),
    d("1.4.1 & 1.4.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/1.4.1 & 1.4.2.pdf")),
    d("2.1.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.1.1.pdf")),
    d("2.2.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.2.1_AQAR_2020-2021.pdf")),
    d("2.2.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.2.2.pdf")),
    d("2.3.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.3.1_AQAR_2020-2021.pdf")),
    d("2.3.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.3.2.pdf")),
    d("2.3.3 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.3.3.pdf")),
    d("2.5.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.5.1.pdf")),
    d("2.5.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.5.2_AQAR_2020-2021.pdf")),
    d("2.6.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.6.1_AQAR_2020-2021.pdf")),
    d("2.6.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.6.2_AQAR_2020-2021.pdf")),
    d("2.6.3 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.6.3.pdf")),
    d("2.7.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/2.7.1.pdf")),
    d("3.2.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/3.2.2-AQAR-2020-2021.pdf")),
    d("3.3.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/3.3.1-AQAR-2020-2021.pdf")),
    d("3.3.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/3.3.2-AQAR-2020-2021.pdf")),
    d("3.3.3 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/3.3.3-AQAR-2020-2021.pdf")),
    d("3.4.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/3.4.1-AQAR-2020-2021.pdf")),
    d("3.4.3 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/3.4.3-AQAR-2020-2021.pdf")),
    d("3.5.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/3.5.1-AQAR-2020-2021.pdf")),
    d("3.5.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/3.5.2-AQAR-2020-2021.pdf")),
    d("4.1.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/4.1.1.pdf")),
    d("4.1.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/4.1.2.pdf")),
    d("4.2.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/4.2.1.pdf")),
    d("4.3.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/4.3.1.pdf")),
    d("4.4.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/4.4.2.pdf")),
    d("5.1.1 Government Scholarship", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.1.1 Government Scholarship.pdf")),
    d("5.1.2 Institutional Scholarship", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.1.2 Institutional Scholarship.pdf")),
    d("5.1.3 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.1.3.pdf")),
    d("5.2.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.2.1.pdf")),
    d("5.2.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.2.2.pdf")),
    d("5.2.3 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.2.3.pdf")),
    d("5.3.2 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.3.2 AQAR 2020-21.pdf")),
    d("5.3.3 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.3.3.pdf")),
    d("5.4.1 AQAR 2020-2021", asset("/documents/iqac/naac-iqac/aqar+2020-2021/5.4.1.pdf")),
    d("6.1.2 NCERC 2020-21", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.1.2-NCERC.pdf")),
    d("6.3.1 NCERC HR POLICY", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.3.1-NCERC-HR-POLICY.pdf")),
    d("6.3.5 NCERC 2020-21", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.3.5-NCERC.pdf")),
    d("6.4.1 NCERC 2020-21", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.4.1-NCERC.pdf")),
    d("6.4.3 Balance Sheet", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.4.3-Balance-Sheet.pdf")),
    d("6.3.3 NCERC", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.3.3 NCERC.pdf")),
    d("6.3.4 NCERC", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.3.4 AQAR 20-21.pdf")),
    d("6.5.2", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.5.2.pdf")),
    d("6.5.3 IQAC Meeting Minutes", asset("/documents/iqac/naac-iqac/aqar+2020-2021/6.5.3 IQAC meeting minutes 2020-21.pdf")),
];

const criteria1Documents: DocumentItem[] = [
    d("1.1.1 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.1.1NCERC.pdf")),
    d("1.1.2 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.1.2NCERC.pdf")),
    d("1.1.3 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.1.3NCERC.pdf")),
    d("1.2.1 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.2.1NCERC.pdf")),
    d("1.2.2 NCERC 1", asset("/documents/iqac/naac-iqac/criteria1/1.2.2NCERC1.pdf")),
    d("1.2.2 NCERC 2", asset("/documents/iqac/naac-iqac/criteria1/1.2.2NCERC2.pdf")),
    d("1.2.2 NCERC 3", asset("/documents/iqac/naac-iqac/criteria1/1.2.2NCERC3.pdf")),
    d("1.2.2 NCERC 4", asset("/documents/iqac/naac-iqac/criteria1/1.2.2NCERC4.pdf")),
    d("1.2.2 NCERC 5", asset("/documents/iqac/naac-iqac/criteria1/1.2.2NCERC5.pdf")),
    d("1.2.3 POS", asset("/documents/iqac/naac-iqac/criteria1/1.2.3POS.pdf")),
    d("1.3.1 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.3.1NCERC.pdf")),
    d("1.3.2 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.3.2NCERC.pdf")),
    d("1.3.2 POS", asset("/documents/iqac/naac-iqac/criteria1/1.3.2POS.pdf")),
    d("1.3.3 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.3.3NCERC.pdf")),
    d("1.3.3 POS", asset("/documents/iqac/naac-iqac/criteria1/1.3.3POS.pdf")),
    d("1.4.1 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.4.1NCERC.pdf")),
    d("1.4.2 NCERC", asset("/documents/iqac/naac-iqac/criteria1/1.4.2NCERC.pdf")),
];


const criteria2Documents: DocumentItem[] = [
    // 2.1
    d("2.1.1 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.1.1ncerc.pdf")),
    d("2.1.2 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.1.2ncerc.pdf")),

    // 2.2
    d("2.2.1 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.2.1ncerc.pdf")),
    d("2.2.2 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.2.2ncerc.pdf")),

    // 2.3
    d("2.3.1 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.3.1ncerc.pdf")),
    d("2.3.2 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.3.2ncerc.pdf")),
    d("ICT classroom photo", asset("/documents/iqac/naac-iqac/criteria2/ICT-classroom-photo.docx")),
    d("LMS", asset("/documents/iqac/naac-iqac/criteria2/LMS.doc")),
    d("2.3.3 NCERC (2)", asset("/documents/iqac/naac-iqac/criteria2/2.3.3-(2)ncerc.pdf")),
    d("2.3.3 NCERC (3)", asset("/documents/iqac/naac-iqac/criteria2/2.3.3-(3)ncerc.pdf")),

    // 2.4
    d("2.4.1 NCERC (1)", asset("/documents/iqac/naac-iqac/criteria2/2.4.1(1)ncerc.pdf")),

    // 2.5
    d("2.5.1 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.5.1ncerc.pdf")),
    d("2.5.2 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.5.2ncerc.pdf")),

    // 2.6
    d("2.6.1 NCERC (1)", asset("/documents/iqac/naac-iqac/criteria2/2.6.1(1)ncerc.pdf")),
    d("2.6.1 NCERC (2)", asset("/documents/iqac/naac-iqac/criteria2/2.6.1-(2)ncerc.pdf")),
    d("2.6.2 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.6.2ncerc.pdf")),
    d("2.6.3 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.6.3ncerc.pdf")),

    // 2.7
    d("2.7.1 NCERC", asset("/documents/iqac/naac-iqac/criteria2/2.7.1ncerc.pdf")),
    d("B.Tech 2015-19 Student List Screenshot from KTU", asset("/documents/iqac/naac-iqac/criteria2/B.Tech-2015-19_Student_List-Screenshot-from-KTU.docx")),
    d("M.Tech 2019-21 Student List Screenshot from KTU", asset("/documents/iqac/naac-iqac/criteria2/M.Tech-2019-21_Student_List-Screenshot-from-KTU.docx")),
    d("MBA 2019-21 Student List Screenshot from KTU", asset("/documents/iqac/naac-iqac/criteria2/MBA-2019-21_Student_List-Screenshot-from-KTU.docx")),
    d("MCA 2019-22 Student List Screenshot from KTU", asset("/documents/iqac/naac-iqac/criteria2/MCA-2019-22_Student_List Screenshot-from-KTU.docx")),
];

const criteria2Sections: ResourceSection[] = [
    {
        title: "Criteria 2",
        documents: criteria2Documents,
    },
    {
        title: "Faculty Profile",
        documents: [
            d("NCERC Facultyprofile 2019-20 (1)", asset("/documents/iqac/naac-iqac/criteria2/NCERC-Facultyprofile-2019-20.pdf")),
            d("NCERC Facultyprofile 2019-20 (2)", asset("/documents/iqac/naac-iqac/criteria2/NCERC-Facultyprofile-2019-20(2).pdf")),
            d("NCERC Facultyprofile 2019-20 (3)", asset("/documents/iqac/naac-iqac/criteria2/NCERC-Facultyprofile-2019-20(3).pdf")),
            d("NCERC Facultyprofile 2018-19", asset("/documents/iqac/naac-iqac/criteria2/NCERC-Facultyprofile-2018-19.pdf")),
            d("NCERC Facultyprofile 2017-18", asset("/documents/iqac/naac-iqac/criteria2/NCERC-Facultyprofile-2017-18.pdf")),
            d("NCERC Facultyprofile 2016-17", asset("/documents/iqac/naac-iqac/criteria2/NCERC-Facultyprofile-2016-17.pdf")),
            d("NCERC Facultyprofile 2015-16", asset("/documents/iqac/naac-iqac/criteria2/NCERC-Facultyprofile-2015-16.pdf")),
        ],
    },
    {
        title: "HEI Teaching Faculty List",
        documents: [
            d("TEACHING STAFF LIST 2019-20", asset("/documents/iqac/naac-iqac/criteria2/Teaching-staff-List-2019-2020.xlsx")),
            d("TEACHING STAFF LIST 2018-19", asset("/documents/iqac/naac-iqac/criteria2/Teaching-staff-List-2018-2019.xlsx")),
            d("TEACHING STAFF LIST 2017-18", asset("/documents/iqac/naac-iqac/criteria2/Teaching-staff-List-2017-2018.xlsx")),
            d("TEACHING STAFF LIST 2016-17", asset("/documents/iqac/naac-iqac/criteria2/Teaching-staff-List-2016-2017.xlsx")),
            d("TEACHING STAFF LIST 2015-16", asset("/documents/iqac/naac-iqac/criteria2/Teaching-staff-List-2015-2016.xlsx")),
        ],
    },
    {
        title: "AICTE Handbook",
        documents: [
            d("AICTE Approval Process Handbook 2019-20", asset("/documents/iqac/naac-iqac/criteria2/AICTE-ApprovalProcessHandbook2019-20.pdf")),
            d("AICTE Approval Process Handbook 2018-19", asset("/documents/iqac/naac-iqac/criteria2/AICTE-ApprovalProcessHandbook2018-19.pdf")),
            d("AICTE Approval Process Handbook 2017-18", asset("/documents/iqac/naac-iqac/criteria2/AICTE-ApprovalProcessHandbook2017-18.pdf")),
            d("AICTE Approval Process Handbook 2016-17", asset("/documents/iqac/naac-iqac/criteria2/AICTE-ApprovalProcessHandbook2016-17.pdf")),
            d("AICTE Approval Process Handbook 2015-16", asset("/documents/iqac/naac-iqac/criteria2/AICTE-ApprovalProcessHandbook2015-16.pdf")),
        ],
    },
    {
        title: "Extended Profile",
        documents: [
            d("Student Full Time Teacher Ratio", asset("/documents/iqac/naac-iqac/criteria2/2.2.2NCERC-student-full-time-teacher-ratio.pdf")),
            d("Ratio of students to mentor", asset("/documents/iqac/naac-iqac/criteria2/2.3.3-1-NCERC-Ratio-of-students-to-mentor (1).pdf")),
            d("Mentor Circulars", asset("/documents/iqac/naac-iqac/criteria2/2.3.3NCERC-Mentor-Circulars.pdf")),
            d("Mentor Mentee Ratio", asset("/documents/iqac/naac-iqac/criteria2/2.3.3NCERC-Mentor-Mentee-Ratio.pdf")),
            d("Mentor Mentee Ratio (1)", asset("/documents/iqac/naac-iqac/criteria2/2.3.3NCERC-Mentor-Mentee-Ratio (1).pdf")),
            d("Mentor Mentee Ratio (3)", asset("/documents/iqac/naac-iqac/criteria2/2.3.3NCERC-Mentor-Mentee-Ratio (3).pdf")),
            d("Final Year Students", asset("/documents/iqac/naac-iqac/criteria2/Final-Year-Students-NCERC1.pdf")),
            d("HEI Faculty", asset("/documents/iqac/naac-iqac/criteria2/HEI-Faculty.pdf")),
            d("NCERC Faculty Sanctioned", asset("/documents/iqac/naac-iqac/criteria2/NCERC-Faculty-Sanctioned-Post.pdf")),
            d("No. of Program", asset("/documents/iqac/naac-iqac/criteria2/No.of-Program-Ncerc.pdf")),
            d("Student Enrollment", asset("/documents/iqac/naac-iqac/criteria2/Student-enrollment-ncerc.pdf")),
            d("SC ST Part-A", asset("/documents/iqac/naac-iqac/criteria2/SC-ST-part-A.pdf")),
            d("NO OF COURSES", asset("/documents/iqac/naac-iqac/criteria2/NO-OF-COURSES.pdf")),
            d("Annual Report", asset("/documents/iqac/naac-iqac/criteria2/Annual-Report.pdf")),
        ],
    },
];

const criteria3Documents: DocumentItem[] = [
    d("3.1.1 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.1.1NCERC.pdf")),
    d("3.1.2 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.1.2NCERC.pdf")),
    d("3.1.3 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.1.3NCERC.pdf")),

    d("3.2.1 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.2.1NCERC.pdf")),
    d("3.2.2 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.2.2NCERC.pdf")),

    d("3.3.2 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.3.2NCERC.pdf")),
    d("3.3.3 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.3.3NCERC.pdf")),
    d("3.3.3 NCERC Excel", asset("/documents/iqac/naac-iqac/criteria3/3.3.3.xlsx")),

    d("3.4.1 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.4.1NCERC.pdf")),
    d("3.4.2 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.4.2NCERC.pdf")),
    d("3.4.3 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.4.3NCERC.pdf")),
    d("3.4.4 NCERC Excel", asset("/documents/iqac/naac-iqac/criteria3/3.4.4.xlsx")),

    d("3.5.1 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria3/3.5.1NCERC2017-18.pdf")),
    d("3.5.1 NCERC 2019-20", asset("/documents/iqac/naac-iqac/criteria3/3.5.1NCERC2019-20.pdf")),
    d("3.5.1 NCERC 2018-19", asset("/documents/iqac/naac-iqac/criteria3/3.5.1NCERC2018-19.pdf")),
    d("3.5.1 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria3/3.5.1NCERC2016-17.pdf")),

    d("3.5.2 NCERC", asset("/documents/iqac/naac-iqac/criteria3/3.5.2NCERC.pdf")),
    d("3.5.2 NCERC-XLX", asset("/documents/iqac/naac-iqac/criteria3/3.5.2NCERC-1.xlsx")),
];

const criteria4Documents: DocumentItem[] = [
    d("4.1.1 NCERC Infrastructure", asset("/documents/iqac/naac-iqac/criteria4/4.1.1NCERC-Infrastructure.pdf")),

    d("4.1.2 NCERC Facilities for cultural sports & games", asset("/documents/iqac/naac-iqac/criteria4/4.1.2NCERC-Facilities-for-cultural-sports&games-big.pdf")),

    d("4.1.3 NCERC Geo Tagged Photographs of Classrooms", asset("/documents/iqac/naac-iqac/criteria4/4.1.3NCERC-Geo-Tagged-Photographs-of-Classrooms.pdf")),

    d("4.2.1 NCERC Library", asset("/documents/iqac/naac-iqac/criteria4/4.2.1NCERC-Library.pdf")),

    d("4.2.2 NCERC Subsciption of E-Resources", asset("/documents/iqac/naac-iqac/criteria4/4.2.2NCERC-Subsciption-of-E-Resources.pdf")),

    d("4.2.4 NCERC Library Usage Details", asset("/documents/iqac/naac-iqac/criteria4/4.2.4NCERC-Library-Usage-Details.pdf")),

    d("4.3.1 NCERC IT Facilities", asset("/documents/iqac/naac-iqac/criteria4/4.3.1NCERC-IT-Facilities-big.pdf")),

    d("4.3.2 NCERC Student Computer Ratio", asset("/documents/iqac/naac-iqac/criteria4/4.3.2NCERC-Student-Computer-Ratio.pdf")),

    d("4.3.3 NCERC Internet Bandwidth", asset("/documents/iqac/naac-iqac/criteria4/4.3.3NCERC-Internet-Bandwidth.pdf")),
];

const criteria5Documents: DocumentItem[] = [
    // 5.1.1
    d("5.1.1 NCERC 2015-16", asset("/documents/iqac/naac-iqac/criteria5/5.1.1NCERC2015-2016.pdf")),
    d("5.1.1 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria5/5.1.1NCERC2016-2017.pdf")),
    d("5.1.1 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria5/5.1.1NCERC2017-2018.pdf")),
    d("5.1.1 NCERC 2018-19", asset("/documents/iqac/naac-iqac/criteria5/5.1.1NCERC2018-2019.pdf")),
    d("5.1.1 NCERC 2019-20", asset("/documents/iqac/naac-iqac/criteria5/5.1.1NCERC2019-2020.pdf")),

    // 5.1.2
    d("5.1.2 NCERC 2015-16", asset("/documents/iqac/naac-iqac/criteria5/5.1.2NCERC2015-2016.pdf")),
    d("5.1.2 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria5/5.1.2NCERC2016-2017.pdf")),
    d("5.1.2 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria5/5.1.2NCERC2017-2018.pdf")),
    d("5.1.2 NCERC 2018-19", asset("/documents/iqac/naac-iqac/criteria5/5.1.2NCERC2018-2019.pdf")),
    d("5.1.2 NCERC 2019-20", asset("/documents/iqac/naac-iqac/criteria5/5.1.2NCERC2019-2020.pdf")),

    // 5.1.3
    d("5.1.3 NCERC 2015-16", asset("/documents/iqac/naac-iqac/criteria5/5.1.3NCERC-2015-16.pdf")),
    d("5.1.3 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria5/5.1.3NCERC-2016-17.pdf")),
    d("5.1.3 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria5/5.1.3NCERC-2017-18.pdf")),
    d("5.1.3 NCERC 2018-19", asset("/documents/iqac/naac-iqac/criteria5/5.1.3NCERC-2018-19.pdf")),
    d("5.1.3 NCERC 2019-20", asset("/documents/iqac/naac-iqac/criteria5/5.1.3NCERC-2019-20.pdf")),

    // 5.1.4
    d("5.1.4 NCERC 2015-16", asset("/documents/iqac/naac-iqac/criteria5/5.1.4NCERC-2015-16.pdf")),
    d("5.1.4 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria5/5.1.4NCERC-2016-17.pdf")),
    d("5.1.4 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria5/5.1.4NCERC-2017-18.pdf")),
    d("5.1.4 NCERC 2018-19", asset("/documents/iqac/naac-iqac/criteria5/5.1.4NCERC-2018-19.pdf")),
    d("5.1.4 NCERC 2019-20", asset("/documents/iqac/naac-iqac/criteria5/5.1.4NCERC-2019-20.pdf")),

    // 5.1.5
    d("5.1.5 NCERC Antiragging committee", asset("/documents/iqac/naac-iqac/criteria5/5.1.5NCERC-Antiragging-committee.pdf")),
    d("5.1.5 NCERC Gender equality and sexual harassment cell", asset("/documents/iqac/naac-iqac/criteria5/5.1.5NCERC-Gender-equality-and-sexual-harassment-cell.pdf")),
    d("5.1.5 NCERC Grievance Cell", asset("/documents/iqac/naac-iqac/criteria5/5.1.5NCERC-Online-Grievance.pdf")),

    d("Capacity Building & Skills Enhancement", "https://ncerc.ac.in/capacity-building-skills-enhancement"),

    // 5.2.1
    d("5.2.1 NCERC PLACEMENT 2015-16", asset("/documents/iqac/naac-iqac/criteria5/5.2.1NCERC-PLACEMENT-2015-16.pdf")),
    d("5.2.1 NCERC PLACEMENT 2016-17", asset("/documents/iqac/naac-iqac/criteria5/5.2.1NCERC-PLACEMENT-2016-17.pdf")),
    d("5.2.1 NCERC PLACEMENT 2017-18", asset("/documents/iqac/naac-iqac/criteria5/5.2.1NCERC-PLACEMENT-2017-18.pdf")),
    d("5.2.1 NCERC PLACEMENT 2018-19", asset("/documents/iqac/naac-iqac/criteria5/5.2.1NCERC-PLACEMENT-2018-19.pdf")),
    d("5.2.1 NCERC PLACEMENT 2019-20", asset("/documents/iqac/naac-iqac/criteria5/5.2.1NCERC-PLACEMENT-2019-20.pdf")),
    d("5.2.2 NCERC", asset("/documents/iqac/naac-iqac/criteria5/5.2.2NCERC.pdf")),
    d("5.2.3 NCERC", asset("/documents/iqac/naac-iqac/criteria5/5.2.3NCERC.pdf")),

    // 5.3.1
    d("5.3.1 NCERC Supporting Docs", asset("/documents/iqac/naac-iqac/criteria5/5.3.1NCERC-Supporting-Docs.pdf")),

    // 5.3.2
    d("5.3.2 NCERC Course Committee", asset("/documents/iqac/naac-iqac/criteria5/5.3.2NCERC-Course-committee.pdf")),
    d("5.3.2 NCERC Hostel and Food committee", asset("/documents/iqac/naac-iqac/criteria5/5.3.2NCERC-Hostel-and-Food-committee.pdf")),
    d("5.3.2 NCERC ICC and Womencell", asset("/documents/iqac/naac-iqac/criteria5/5.3.2NCERC-ICC-and-womencell.pdf")),
    d("5.3.2 NCERC Students welfare committee new", asset("/documents/iqac/naac-iqac/criteria5/5.3.2NCERC-Students-welfare-committee-new.pdf")),
    d("5.3.2 NCERC Transportation committee", asset("/documents/iqac/naac-iqac/criteria5/5.3.2NCERC-Transportationcommittee.pdf")),

    // 5.3.3
    d("5.3.3 NCERC 2019-20", asset("/documents/iqac/naac-iqac/criteria5/5.3.3NCERC2019-20.pdf")),
    d("5.3.3 NCERC 2018-19", asset("/documents/iqac/naac-iqac/criteria5/5.3.3NCERC2018-19.pdf")),
    d("5.3.3 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria5/5.3.3NCERC2017-18.pdf")),
    d("5.3.3 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria5/5.3.3NCERC2016-17.pdf")),
    d("5.3.3 NCERC 2015-16", asset("/documents/iqac/naac-iqac/criteria5/5.3.3NCERC2015-16.pdf")),
    d("5.3.3 NCERC REPORTS SPORTS AND ARTS", asset("/documents/iqac/naac-iqac/criteria5/5.3.3NCERC-REPORTS-SPORTSANDARTS.pdf")),

    // 5.4.1
    d("5.4.1 ALUMNI INFORMATION", asset("/documents/iqac/naac-iqac/criteria5/5.3.1ALUMNI-INFORMATION.pdf")),
];

const criteria6Documents: DocumentItem[] = [
    // 6.1
    d("6.1.1 NCERC", asset("/documents/iqac/naac-iqac/criteria6/6.1.1NCERC-upload.pdf")),
    d("6.1.2 NCERC", asset("/documents/iqac/naac-iqac/criteria6/6.1.2NCERC-upload.pdf")),

    // 6.2
    d("6.2.1 NCERC", asset("/documents/iqac/naac-iqac/criteria6/6.2.1NCERC-upload.pdf")),
    d("6.2.2 NCERC", asset("/documents/iqac/naac-iqac/criteria6/6.2.2NCERC-upload.pdf")),
    d("6.2.3 NCERC i-Campus", asset("/documents/iqac/naac-iqac/criteria6/6.2.3NCERC-I-Campus.pdf")),

    // 6.3.1
    d("6.3.1 NCERC HR manual", asset("/documents/iqac/naac-iqac/criteria6/6.3.1NCERC-HR-manual.pdf")),

    // 6.3.2
    d("6.3.2 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria6/6.3.2NCERC-2017-18.pdf")),
    d("6.3.2 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria6/6.3.2NCERC-2016-17.pdf")),
    d("6.3.2 NCERC 2015-16", asset("/documents/iqac/naac-iqac/criteria6/6.3.2NCERC-2015-16.pdf")),

    // 6.3.3
    d("6.3.3 NCERC 2019-20", asset("/documents/iqac/naac-iqac/criteria6/6.3.3NCERC-2019-20.pdf")),
    d("6.3.3 NCERC 2018-19", asset("/documents/iqac/naac-iqac/criteria6/6.3.3NCERC-2018-19.pdf")),
    d("6.3.3 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria6/6.3.3NCERC-2017-18.pdf")),
    d("6.3.3 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria6/6.3.3NCERC-2016-17.pdf")),
    d("6.3.3 NCERC 2015-16", asset("/documents/iqac/naac-iqac/criteria6/6.3.3NCERC-2015-16.pdf")),

    // 6.3.4
    d("6.3.4 NCERC 2019-20", asset("/documents/iqac/naac-iqac/criteria6/6.3.4NCERC-2019-20.pdf")),
    d("6.3.4 NCERC 2018-19", asset("/documents/iqac/naac-iqac/criteria6/6.3.4NCERC-2018-19.pdf")),
    d("6.3.4 NCERC 2017-18", asset("/documents/iqac/naac-iqac/criteria6/6.3.4NCERC-2017-18.pdf")),
    d("6.3.4 NCERC 2016-17", asset("/documents/iqac/naac-iqac/criteria6/6.3.4NCERC-2016-17.pdf")),
    d("6.3.4 NCERC 2015-16", asset("/documents/iqac/naac-iqac/criteria6/6.3.4NCERC-2015-16.pdf")),
    d("6.3.4 NCERC Program and Faculty list", asset("/documents/iqac/naac-iqac/criteria6/6.3.4NCERC-Program-and-Faclty-list.pdf")),

    // 6.3.5
    d("6.3.5 NCERC Performance samples", asset("/documents/iqac/naac-iqac/criteria6/6.3.5.NCERC-Perfomance-samples.pdf")),

    // 6.4
    d("6.4.1 NCERC internal & external audit", asset("/documents/iqac/naac-iqac/criteria6/6.4.1NCERC-internal-audit.pdf")),
    d("6.4.3 NCERC Final Balance sheet", asset("/documents/iqac/naac-iqac/criteria6/6.4.3NCERC-Balance-sheet.pdf")),

    // 6.5.1
    d("6.5.1 NCERC Blooms Taxonomy", asset("/documents/iqac/naac-iqac/criteria6/6.5.1NCERC-Blooms-Taxonomy.pdf")),

    // 6.5.2
    d("6.5.2 NCERC Bloom and nsite", asset("/documents/iqac/naac-iqac/criteria6/6.5.2NCERC-Bloom-and-nsite-upload.pdf")),
    d("6.5.2 NCERC Blooms taxonomy", asset("/documents/iqac/naac-iqac/criteria6/6.5.2NCERC-Blooms-taxonomy-upload.pdf")),

    // 6.5.3
    d("6.5.3 NCERC Collaborative quality initiatives", asset("/documents/iqac/naac-iqac/criteria6/6.5.3 NCERC Collaborative quality initiatives.pdf")),
    d("6.5.3 NCERC ISO", asset("/documents/iqac/naac-iqac/criteria6/6.5.3 NCERC ISO.pdf")),
    d("6.5.3 NCERC NIRF", asset("/documents/iqac/naac-iqac/criteria6/6.5.3 NCERC NIRF.pdf")),
    d("6.5.3 NCERC-IQAC-Minutes of meetings", asset("/documents/iqac/naac-iqac/criteria6/6.5.3 NCERC-IQAC-Minutes of meetings.pdf")),
];

const criteria7Documents: DocumentItem[] = [
    // 7.1
    d("7.1 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1NCERC.pdf")),
    d("7.1 NCERC GEAP", asset("/documents/iqac/naac-iqac/criteria7/7.1NCERC-GEAP.pdf")),

    // 7.1.2
    d("7.1.2 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.2NCERC.pdf")),
    d("7.1.2 NCERC NEW", asset("/documents/iqac/naac-iqac/criteria7/7.1.2NCERC-NEW.pdf")),

    // 7.1.3
    d("7.1.3 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.3NCERC.pdf")),
    d("7.1.3 NCERC GEOTAG", asset("/documents/iqac/naac-iqac/criteria7/7.1.3NCERC-GEOTAG.pdf")),
    d("7.1.3 NCERC MOU", asset("/documents/iqac/naac-iqac/criteria7/7.1.3NCERC-MOU.pdf")),

    // 7.1.4
    d("7.1.4 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.4NCERC.pdf")),
    d("7.1.4 NCERC GEOTAG", asset("/documents/iqac/naac-iqac/criteria7/7.1.4NCERC-GEOTAG.pdf")),

    // 7.1.5
    d("7.1.5 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.5NCERC.pdf")),
    d("7.1.5 NCERC GEOTAG", asset("/documents/iqac/naac-iqac/criteria7/7.1.5NCERC-GEOTAG.pdf")),
    d("7.1.5 NCERC POLICY DOC", asset("/documents/iqac/naac-iqac/criteria7/7.1.5NCERC-POLICY-DOC.pdf")),

    // 7.1.6
    d("7.1.6 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.6NCERC.pdf")),
    d("7.1.6 NCERC AUDIT CERTIFICATE", asset("/documents/iqac/naac-iqac/criteria7/7.1.6NCERC-AUDIT-CERTIFI.pdf")),
    d("7.1.6 NCERC AUDIT REPORT", asset("/documents/iqac/naac-iqac/criteria7/7.1.6NCERC-AUDIT-REPORT.pdf")),
    d("7.1.6 NCERC AWARD", asset("/documents/iqac/naac-iqac/criteria7/7.1.6NCERC-AWARD.pdf")),

    // 7.1.7
    d("7.1.7 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.7NCERC.pdf")),
    d("7.1.7 NCERC DIGITAL", asset("/documents/iqac/naac-iqac/criteria7/7.1.7NCERC-DIGITAL.pdf")),
    d("7.1.7 NCERC GEOTAG", asset("/documents/iqac/naac-iqac/criteria7/7.1.7NCERC-GEOTAG.pdf")),

    // 7.1.8
    d("7.1.8 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.8NCERC.pdf")),
    d("7.1.8 NCERC DOC", asset("/documents/iqac/naac-iqac/criteria7/7.1.8NCERC-DOC.pdf")),

    // 7.1.9
    d("7.1.9 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.9NCERC.pdf")),
    d("7.1.9 NCERC A", asset("/documents/iqac/naac-iqac/criteria7/7.1.9NCERC-A.pdf")),

    // 7.1.10
    d("7.1.10 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.10NCERC.pdf")),
    d("7.1.10 NCERC COMMITTEE", asset("/documents/iqac/naac-iqac/criteria7/7.1.10NCERC-COMMITTEE.pdf")),
    d("7.1.10 NCERC ETHICS", asset("/documents/iqac/naac-iqac/criteria7/7.1.10NCERC-ETHICS.pdf")),

    // 7.1.11
    d("7.1.11 NCERC", asset("/documents/iqac/naac-iqac/criteria7/7.1.11NCERC.pdf")),
    d("7.1.11 NCERC PHOTOS", asset("/documents/iqac/naac-iqac/criteria7/7.1.11NCERC-PHOTOS.pdf")),
    d("7.1.11 NCERC REPORT", asset("/documents/iqac/naac-iqac/criteria7/7.1.11NCERC-REPORT.pdf")),
];

const bestPracticesDocuments: DocumentItem[] = [
    d("7.2.1 NCERC", asset("/documents/iqac/naac-iqac/best-practises/7.2.1NCERC.pdf")),
    d("7.2.1 NCERC BPB", asset("/documents/iqac/naac-iqac/best-practises/7.2.1NCERC-BPB.pdf")),
];

const ssrDocuments: DocumentItem[] = [
    d("NCERC APPROVED NAAC SSR SEPTEMBER 2021", asset("/documents/iqac/naac-iqac/ssr/NCERC-APPROVED-NAAC-SSR-SEPTEMBER-2021.pdf")),
];

const dvvSections: ResourceSection[] = [
    {
        title: "Criteria 1",
        documents: [
            d(
                "1.1.3 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.1.3NCERC.pdf")
            ),
            d(
                "1.2.1 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.2.1NCERC.pdf")
            ),
            d(
                "1.2.2 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.2.2NCERC.pdf")
            ),
            d(
                "1.2.3 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.2.3NCERC.pdf")
            ),
            d(
                "1.3.2 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.3.2NCERC.pdf")
            ),
            d(
                "1.3.2 NCERC 15-16",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.3.2NCERC15-16.pdf")
            ),
            d(
                "1.3.2 NCERC 16-17",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.3.2NCERC16-17.pdf")
            ),
            d(
                "1.3.2 NCERC 17-18",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.3.2NCERC17-18.pdf")
            ),
            d(
                "1.3.2 NCERC 18-19",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.3.2NCERC18-19.pdf")
            ),
            d(
                "1.3.2 NCERC 19-20",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.3.2NCERC19-20.pdf")
            ),
            d(
                "1.3.3 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.3.3NCERC.pdf")
            ),
            d(
                "1.4.1 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.4.1NCERC.pdf")
            ),
            d(
                "1.4.2 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria1/1.4.2NCERC.pdf")
            ),
        ],
    },
    {
        title: "Criteria 2",
        documents: [
            d(
                "2.1.1 NCERC AVERAGE ENROLLMENT PERCENTAGE",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria2/2.1.1+NCERC+AVERAGE+ENROLLMENT+PERCENTAGE.pdf")
            ),
            d(
                "2.1.2.1 NCERC RESERVATION CATEGORY BASED ON STUDENTS ADMISSION",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria2/2.1.2.1+NCERC+RESERVATION+CATEGORY+BASED+ON+STUDENTS+ADMISSION.pdf")
            ),
            d(
                "2.4.1 NCERC FACULTY MEMBERS",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria2/2.4.1+NCERC+FACULTY+MEMBERS.pdf")
            ),
            d(
                "2.4.2 NCERC PHD FACULTY MEMBERS",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria2/2.4.2+NCERC+PHD+FACULTY+MEMBERS.pdf")
            ),
            d(
                "2.4.3 AVERAGE TEACHING EXPERIENCE OF FULL TIME TEACHERS IN THE SAME INSTITUTION",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria2/2.4.3+AVERAGE+TEACHING+EXPERIENCE+OF+FULL+TIME+TEACHERS+IN+THE+SAME+INSTITUTION.pdf")
            ),
            d(
                "2.6.3 NCERC AVERAGE PASS PERCENTAGE OF STUDENTS",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria2/2.6.3+NCERC+AVERAGE+PASS+PERCENTAGE+OF+STUDENTS.pdf")
            ),
        ],
    },
    { title: "Criteria 3", documents: [] },

    {
        title: "Criteria 4",
        documents: [
            d(
                "4.1 Total Number of Classrooms & Seminar Halls",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.1+Total+Number+of+Classrooms+%26+Seminar+Halls.pdf")
            ),
            d(
                "4.1.4 Average percentage of expenditure for infrastructure augmentation",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.1.4+Average+percentage+of+expenditure+for+infrastructure+augmentation.pdf")
            ),
            d(
                "4.2 Total Expenditure excluding salary year-wise during last five years ( INR in Lakhs)",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.2+Total+Expenditure+excluding+salary+year-wise+during+last+five+years+(+INR+in+Lakhs).pdf")
            ),
            d(
                "4.2.2 The institution has subscription for e-resources",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.2.2+The+institution+has+subscription+for+e-resources.pdf")
            ),
            d(
                "4.2.3 Average annual expenditure for purchase of books & Journals",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.2.3+Average+annual+expenditure+for+purchase+of+books+%26+Journals.pdf")
            ),
            d(
                "4.2.4 Percentage per day usage of library by teachers and students",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.2.4+Percentage+per+day+usage+of+library+by+teachers+and+students.pdf")
            ),
            d(
                "4.3 Number of Computers",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.3+Number+of+Computers.pdf")
            ),
            d(
                "4.3.2 Student - Computer ratio (Data for the latest completed academic year)",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.3.2+Student+-+Computer+ratio+(Data+for+the+latest+completed+academic+year).pdf")
            ),
            d(
                "4.4.1 Average percentage of expenditure incurred on maintenance",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria4/4.4.1+Average+percentage+of+expenditure+incurred+on+maintenance.pdf")
            ),
        ],
    },

    {
        title: "Criteria 5",
        documents: [
            d(
                "5.1.1 Average percentage of students benefitted in Government scholarship",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria5/5.1.1+Average+percentage+of+students+benefitted+in+Government+scholarship.pdf")
            ),
            d(
                "5.1.3",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria5/5.1.3.pdf")
            ),
            d(
                "5.1.4",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria5/5.1.4.pdf")
            ),
            d(
                "5.2.1",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria5/5.2.1.pdf")
            ),
            d(
                "NCERC-NAAC 5.3.3 Justification",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria5/NCERC-NAAC+5.3.3+Justification.pdf")
            ),
        ],
    },

    {
        title: "Criteria 6",
        documents: [
            d(
                "6.3.4 NCERC PROGRAM LIST",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.3.4NCERC+PROGRAM+LIST.pdf")
            ),
            d(
                "6.3.4 NCERC 2015-2016",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.3.4NCERC2015-2016.pdf")
            ),
            d(
                "6.3.4 NCERC 2016-2017",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.3.4NCERC2016-2017.pdf")
            ),
            d(
                "6.3.4 NCERC 2017-2018",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.3.4NCERC2017-2018.pdf")
            ),
            d(
                "6.3.4 NCERC 2018-2019",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.3.4NCERC2018-2019.pdf")
            ),
            d(
                "6.3.4 NCERC 2019-2020",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.3.4NCERC2019-2020.pdf")
            ),
            d(
                "6.5.3 NCERC IQAC Minutes of meetings",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.5.3+NCERC++IQAC+Minutes+of+meetings.pdf")
            ),
            d(
                "6.5.3 NCERC ISO",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.5.3+NCERC+ISO.pdf")
            ),
            d(
                "6.5.3 NCERC NIRF",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria6/6.5.3+NCERC+NIRF.pdf")
            ),
        ],
    },

    {
        title: "Criteria 7",
        documents: [
            d(
                "7.1.2 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria7/7.1.2+NCERC.pdf")
            ),
            d(
                "7.1.4 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria7/7.1.4+NCERC.pdf")
            ),
            d(
                "7.1.5 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria7/7.1.5+NCERC.pdf")
            ),
            d(
                "7.1.6 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria7/7.1.6+NCERC.pdf")
            ),
            d(
                "7.1.7 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria7/7.1.7+NCERC.pdf")
            ),
            d(
                "7.1.10 NCERC",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria7/7.1.10+NCERC.pdf")
            ),
            d(
                "Code of Conduct Policy",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria7/Code+of+Conduct+Policy+doc.pdf")
            ),
            d(
                "Green Campus Policy",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/criteria7/GreenCampusPolicy.pdf")
            ),
        ],
    },

    {
        title: "EXTENDED PROFILE",
        documents: [
            d(
                "1.1 NCERC NUMBER OF COURSES",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/1.1++NCERC+NUMBER+OF+COURSES.pdf")
            ),
            d(
                "1.2 NCERC NUMBER OF PROGRAMS",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/1.2+NCERC+NUMBER+OF+PROGRAMS.pdf")
            ),
            d(
                "1.2 NO OF PGMS -LAST 5 YEAR",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/1.2+NO+OF+PGMS+-LAST+5+YEAR.pdf")
            ),
            d(
                "2.1 NCERC STUDENT ENROLLMENT 2015-2016",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/2.1+NCERC+STUDENT+ENROLLMENT+2015-2016.pdf")
            ),
            d(
                "2.1 NCERC STUDENT ENROLLMENT 2016-2017",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/2.1+NCERC+STUDENT+ENROLLMENT+2016-2017.pdf")
            ),
            d(
                "2.1. NCERC STUDENT ENROLLMENT 2017-2018",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/2.1.+NCERC+STUDENT+ENROLLMENT+2017-2018.pdf")
            ),
            d(
                "2.1 NCERC STUDENT ENROLLMENT 2018-2019",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/2.1+NCERC+STUDENT+ENROLLMENT+2018-2019.pdf")
            ),
            d(
                "2.1 NCERC STUDENT ENROLLMENT 2019-2020",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/2.1+NCERC+STUDENT+ENROLLMENT+2019-2020.pdf")
            ),
            d(
                "2.2 RESERVATION CATEGORY BASED ON SANCTIONED INTAKE",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/2.2++RESERVATION+CATEGORY+BASED+ON+SANCTIONED+INTAKE.pdf")
            ),
            d(
                "2.3 NCERC FINAL YEAR STUDENTS",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/2.3+NCERC+FINAL+YEAR+STUDENTS.pdf")
            ),
            d(
                "3.1NCERC NO OF FULLTIME TEACHERS",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/3.1NCERC+NO+OF+FULLTIME+TEACHERS.pdf")
            ),
            d(
                "3.2 NO OF SANCTIONED POST",
                asset("/documents/iqac/naac-iqac/dvv-clarifications/extended-profile/3.2+NO+OF+SANCTIONED+POST.pdf")
            ),
        ],
    },

];

const resources: Resource[] = [
    { id: "01", title: "IQAC", description: "Learn about the Internal Quality Assurance Cell and access institutional quality assurance documents, meeting minutes and action taken reports.", href: "https://ncerc.ac.in/naac/1", icon: ShieldCheck, category: "Quality Assurance", documents: iqacDocuments },
    { id: "02", title: "AQAR", description: "Access the Annual Quality Assurance Reports and institutional quality documentation.", href: "https://ncerc.ac.in/naac/2", icon: FileCheck2, category: "Annual Quality Assurance Report", documents: aqarDocuments },
    { id: "03", title: "AQAR 2020–2021", description: "Explore the Annual Quality Assurance Report for the academic year 2020–2021 and all supporting documents.", href: "https://ncerc.ac.in/naac/12", icon: FileText, category: "Academic Year 2020–2021", documents: aqar2020Documents },
    { id: "04", title: "SSR", description: "View the Self Study Report prepared as part of the institutional accreditation process.", href: "https://ncerc.ac.in/naac/3", icon: ClipboardCheck, category: "Self Study Report", documents: ssrDocuments },
    { id: "05", title: "Criteria 1", description: "Curricular Aspects and supporting quality assurance documentation.", href: "https://ncerc.ac.in/naac/4", icon: FileText, category: "Curricular Aspects", documents: criteria1Documents },
    { id: "06", title: "Criteria 2", description: "Teaching, Learning and Evaluation related documentation and reports.", href: "https://ncerc.ac.in/naac/5", icon: FileText, category: "Teaching-Learning & Evaluation", sections: criteria2Sections },
    { id: "07", title: "Criteria 3", description: "Research, Innovations and Extension related institutional documentation.", href: "https://ncerc.ac.in/naac/6", icon: FileText, category: "Research, Innovations & Extension", documents: criteria3Documents },
    { id: "08", title: "Criteria 4", description: "Infrastructure and Learning Resources related documentation.", href: "https://ncerc.ac.in/naac/7", icon: FileText, category: "Infrastructure & Learning Resources", documents: criteria4Documents },
    { id: "09", title: "Criteria 5", description: "Student Support and Progression related documentation.", href: "https://ncerc.ac.in/naac/8", icon: FileText, category: "Student Support & Progression", documents: criteria5Documents },
    { id: "10", title: "Criteria 6", description: "Governance, Leadership and Management related documentation.", href: "https://ncerc.ac.in/naac/9", icon: FileText, category: "Governance, Leadership & Management", documents: criteria6Documents },
    { id: "11", title: "Criteria 7", description: "Institutional Values and Best Practices related documentation.", href: "https://ncerc.ac.in/naac/10", icon: FileText, category: "Institutional Values & Best Practices", documents: criteria7Documents },
    { id: "12", title: "Best Practices", description: "Discover the institutional best practices followed by NCERC.", href: "https://ncerc.ac.in/naac/11", icon: Sparkles, category: "Institutional Best Practices", documents: bestPracticesDocuments },
    { id: "13", title: "DVV Clarifications", description: "Access Data Validation and Verification clarification documents through Criteria 1–7 and the Extended Profile.", href: "https://ncerc.ac.in/dvv-page", icon: FileCheck2, category: "Data Validation & Verification", sections: dvvSections },
];

const isPdf = (href: string) => /\.pdf(?:$|[?#])/i.test(href);

export default function Page() {
    const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
    const [selectedSection, setSelectedSection] = useState<ResourceSection | null>(null);
    const [selectedDocument, setSelectedDocument] = useState<DocumentItem | null>(null);
    const closeAllModals = () => {
        setSelectedResource(null);
        setSelectedSection(null);
        setSelectedDocument(null);
    };

    const openResource = (resource: Resource) => {
        setSelectedResource(resource);
        setSelectedSection(null);
        setSelectedDocument(null);
    };

    const closeResourceModal = () => {
        setSelectedResource(null);
        setSelectedSection(null);
    };

    const openDocument = (document: DocumentItem) => {
        setSelectedDocument(document);
    };

    const closeDocument = () => {
        setSelectedDocument(null);
    };

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            if (selectedDocument) return closeDocument();
            if (selectedSection) return setSelectedSection(null);
            if (selectedResource) return closeResourceModal();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedDocument, selectedSection, selectedResource]);

    useEffect(() => {
        const hasModal = Boolean(selectedResource || selectedSection || selectedDocument);
        document.body.style.overflow = hasModal ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedResource, selectedSection, selectedDocument]);

    const renderDocumentList = (documents: DocumentItem[], label = "Document") => (
        <div className="divide-y divide-[#e8e4dc]">
            {documents.length === 0 ? (
                <div className="px-6 py-10 text-center sm:px-8">
                    <p className="m-0 font-sans text-[12px] leading-[1.8] text-[#888]">
                        No clarification documents are currently listed under this section.
                    </p>
                </div>
            ) : (
                documents.map((document, index) => (
                    <button
                        key={`${document.title}-${index}`}
                        type="button"
                        onClick={() => openDocument(document)}
                        className="group flex w-full items-center gap-4 px-6 py-4 text-left transition-all duration-300 hover:bg-[#faf7f2] sm:px-8 sm:py-[18px]"
                    >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#ddd8cf] bg-white font-serif text-[11px] text-[#999] transition-all duration-300 group-hover:border-[#20235A] group-hover:bg-[#20235A] group-hover:text-[#D2B87C]">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9a917f]">
                                {label}
                            </span>
                            <span className="mt-1 block font-serif text-[16px] leading-[1.4] text-[#20235A] transition-colors duration-300 group-hover:text-[#8f7746] sm:text-[17px]">
                                {document.title}
                            </span>
                        </span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center text-[#20235A] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#8f7746]">
                            <ArrowUpRight size={17} />
                        </span>
                    </button>
                ))
            )}
        </div>
    );

    return (
        <>
            <SiteHeader />

            <main className="overflow-hidden bg-[#faf7f2]">
                <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#20235A]">

                    {/* Background */}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

                    {/* Decorative circles */}
                    <div className="pointer-events-none absolute -right-28 -top-36 -z-10 h-[420px] w-[420px] rounded-full border border-[#D2B87C]/10" />
                    <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-[280px] w-[280px] rounded-full border border-[#D2B87C]/10" />
                    <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[360px] w-[360px] rounded-full border border-[#D2B87C]/10" />

                    {/* Gold dotted pattern */}
                    <div
                        className="pointer-events-none absolute right-10 top-10 -z-10 h-36 w-36 opacity-20"
                        style={{
                            backgroundImage:
                                "radial-gradient(#D2B87C 1.5px, transparent 1.5px)",
                            backgroundSize: "14px 14px",
                        }}
                    />

                    <div className="mx-auto max-w-[1400px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                        {/* Breadcrumb */}
                        <div className="mb-12 flex flex-wrap items-center gap-2 text-xs">

                            <Link
                                href="/"
                                className="text-white/40 transition-colors hover:text-[#D2B87C]"
                            >
                                Home
                            </Link>

                            <ChevronRight size={13} className="text-white/25" />

                            <span className="text-[#D2B87C]">
                                IQAC & NAAC
                            </span>

                        </div>

                        {/* Hero Content */}
                        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_0.55fr] lg:items-end lg:gap-16">

                            {/* Left Content */}
                            <div>

                                <div className="mb-5 flex items-center gap-3">

                                    <span className="h-px w-9 bg-[#D2B87C]" />

                                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/50">
                                        Institutional Quality
                                    </span>

                                </div>

                                <h1 className="max-w-4xl font-serif text-4xl font-normal leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                                    Quality, Assurance
                                    <span className="block text-[#D2B87C]">
                                        & Continuous Improvement.
                                    </span>
                                </h1>

                            </div>

                            {/* Right Content */}
                            <div className="lg:border-l lg:border-white/15 lg:pl-8">

                                <p className="max-w-md text-sm leading-7 text-white/60">
                                    Explore the institutional quality assurance framework
                                    of NCERC, including IQAC activities, accreditation
                                    documents, annual reports and supporting quality
                                    documentation.
                                </p>

                                <div className="mt-7 flex items-center gap-3">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D2B87C]/30 text-[#D2B87C]">
                                        <ShieldCheck size={20} strokeWidth={1.5} />
                                    </div>

                                    <div>
                                        <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-white/40">
                                            NCERC
                                        </span>

                                        <span className="mt-1 block font-serif text-base text-white">
                                            Internal Quality Assurance Cell
                                        </span>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                <section className="bg-white">
                    <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:px-16 lg:py-28">
                        <div>
                            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8f7746]">About IQAC</span>
                            <h2 className="mt-5 max-w-[440px] font-serif text-[38px] font-normal leading-[1.1] tracking-[-0.02em] text-[#20235A] sm:text-[46px]">
                                Institutional quality,<span className="block text-[#8f7746]">documented.</span>
                            </h2>
                        </div>
                        <div className="flex items-center">
                            <p className="max-w-[700px] font-sans text-justify text-pretty text-[15px] leading-[2] text-[#666] sm:text-[17px]">
                                The Internal Quality Assurance Cell serves as an important institutional mechanism for maintaining and continuously improving academic and administrative quality. Access reports, meeting minutes, action taken reports and other quality assurance documents through the resources below.
                            </p>
                        </div>
                    </div>
                </section>


                <section className="bg-[#faf7f2]">
                    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-28">
                        {/* Section Heading */}
                        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#ddd9d1] pb-7 sm:mb-12 sm:gap-6 sm:pb-8 lg:flex-row lg:items-end">
                            <div className="min-w-0">
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8f7746]">
                                    Quality Resources
                                </span>

                                <h2 className="mt-3 max-w-3xl font-serif text-[30px] font-normal leading-[1.2] text-[#20235A] sm:mt-4 sm:text-[40px] lg:text-[48px]">
                                    Accreditation &amp; Documentation
                                </h2>
                            </div>

                            <p className="max-w-[360px] text-left font-sans text-[12px] leading-6 text-[#888] sm:leading-[1.8] lg:pb-1">
                                Select a resource to view its details and access the corresponding
                                institutional documentation.
                            </p>
                        </div>

                        {/* Resource List */}
                        <div className="border-t border-[#dcd8d0]">
                            {resources.map((item) => {
                                const Icon = item.icon;

                                const count =
                                    item.documents?.length ??
                                    item.sections?.reduce(
                                        (sum, section) => sum + section.documents.length,
                                        0
                                    ) ??
                                    0;

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => openResource(item)}
                                        className="group relative grid w-full grid-cols-[24px_minmax(0,1fr)_36px] items-start gap-x-3 gap-y-4 border-b border-[#e4e1db] bg-transparent px-1 py-5 text-left transition-all duration-300 hover:bg-white sm:min-h-[125px] sm:grid-cols-[40px_48px_minmax(0,1fr)_40px] sm:items-center sm:gap-x-4 sm:px-2 sm:py-6 lg:grid-cols-[70px_60px_minmax(0,1fr)_50px] lg:gap-x-[22px] lg:px-2 lg:hover:px-4"
                                    >
                                        {/* Resource Number */}
                                        <span className="pt-3 font-serif text-[12px] text-[#b2ada3] transition-colors duration-300 group-hover:text-[#8f7746] sm:pt-0 sm:text-[13px]">
                                            {item.id}
                                        </span>

                                        {/* Resource Icon */}
                                        <span className="relative mt-1 flex h-10 w-10 items-center justify-center border border-[#dcd8d0] bg-[#faf7f2] text-[#20235A] transition-all duration-300 group-hover:border-[#20235A] group-hover:bg-[#20235A] group-hover:text-[#D2B87C] sm:mt-0 sm:h-12 sm:w-12">
                                            <Icon size={21} strokeWidth={1.4} />

                                            {count > 0 && (
                                                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D2B87C] px-1 font-sans text-[8px] font-bold text-[#20235A]">
                                                    {count}
                                                </span>
                                            )}
                                        </span>

                                        {/* Resource Information */}
                                        <span className="col-span-2 min-w-0 pt-0.5 sm:col-span-1 sm:pt-0">
                                            <span className="mb-2 block font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9a917f]">
                                                {item.category}
                                            </span>

                                            <span className="block break-words font-serif text-[21px] font-normal leading-[1.3] text-[#20235A] transition-colors duration-300 group-hover:text-[#8f7746] sm:text-[25px] sm:leading-tight lg:text-[27px]">
                                                {item.title}
                                            </span>

                                            <span className="mt-2 block max-w-[680px] text-left font-sans text-[12px] leading-[1.8] text-[#888] sm:text-[12px]">
                                                {item.description}
                                            </span>
                                        </span>

                                        {/* Open Resource Arrow */}
                                        <span className="col-start-3 row-start-1 flex h-9 w-9 items-center justify-center border border-[#ddd8ce] text-[#20235A] transition-all duration-300 group-hover:border-[#20235A] group-hover:bg-[#20235A] group-hover:text-white sm:col-start-4 sm:row-start-1 sm:h-10 sm:w-10 lg:h-10 lg:w-10">
                                            <ArrowUpRight
                                                size={17}
                                                className="transition-transform duration-300 group-hover:rotate-45"
                                            />
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>


              
            </main>

            {/* RESOURCE / SECTION MODAL */}
            {selectedResource && !selectedSection && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#11162f]/80 px-4 py-6 backdrop-blur-sm" onClick={closeResourceModal}>
                    <div role="dialog" aria-modal="true" className="relative max-h-[90vh] w-full max-w-[900px] overflow-hidden bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
                        <div className="flex items-start justify-between gap-6 border-b border-[#e5e1d9] bg-[#faf7f2] px-6 py-5 sm:px-8">
                            <div>
                                <span className="mb-2 block font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8f7746]">{selectedResource.category}</span>
                                <p className="m-0 font-serif text-[22px] text-[#20235A]">{selectedResource.title}</p>
                                <p className="mt-2 max-w-[700px] font-sans text-[11px] leading-[1.7] text-[#888]">{selectedResource.description}</p>
                            </div>
                            <button type="button" onClick={closeResourceModal} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#ddd8cf] text-[#20235A] transition-colors hover:bg-[#20235A] hover:text-white"><X size={17} /></button>
                        </div>

                        {selectedResource.sections ? (
                            <div className="max-h-[70vh] overflow-y-auto p-4 sm:p-6">
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {selectedResource.sections.map((section, index) => (
                                        <button key={section.title} type="button" onClick={() => setSelectedSection(section)} className="group flex min-h-[100px] items-center gap-4 border border-[#e2ded6] bg-white p-5 text-left transition-all duration-300 hover:border-[#20235A] hover:bg-[#faf7f2]">
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#20235A] font-serif text-[12px] text-[#D2B87C]">{String(index + 1).padStart(2, "0")}</span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-[#9a917f]">{section.documents.length} {section.documents.length === 1 ? "Document" : "Documents"}</span>
                                                <span className="mt-1 block font-serif text-[18px] leading-[1.3] text-[#20235A] group-hover:text-[#8f7746]">{section.title}</span>
                                            </span>
                                            <ChevronRight size={18} className="shrink-0 text-[#20235A] transition-transform group-hover:translate-x-1" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="max-h-[68vh] overflow-y-auto">
                                {renderDocumentList(selectedResource.documents ?? [], selectedResource.title === "IQAC" ? "IQAC Document" : selectedResource.title === "AQAR" ? "AQAR Report" : "Institutional Document")}
                            </div>
                        )}

                        <div className="flex items-center justify-between gap-4 border-t border-[#e5e1d9] bg-white px-6 py-5 sm:px-8">
                            <p className="m-0 font-sans text-[10px] leading-[1.6] text-[#888]">Select a document or section to continue.</p>
                            <button type="button" onClick={closeResourceModal} className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777] transition-colors hover:text-[#20235A]">Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* SECTION DOCUMENT MODAL */}
            {selectedResource && selectedSection && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#11162f]/85 px-4 py-6 backdrop-blur-sm" onClick={() => setSelectedSection(null)}>
                    <div role="dialog" aria-modal="true" className="relative max-h-[90vh] w-full max-w-[900px] overflow-hidden bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
                        <div className="flex items-start justify-between gap-6 border-b border-[#e5e1d9] bg-[#faf7f2] px-6 py-5 sm:px-8">
                            <div>
                                <span className="mb-2 block font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8f7746]">{selectedResource.title}</span>
                                <p className="m-0 font-serif text-[22px] text-[#20235A]">{selectedSection.title}</p>
                            </div>
                            <button type="button" onClick={() => setSelectedSection(null)} aria-label="Back" className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#ddd8cf] text-[#20235A] transition-colors hover:bg-[#20235A] hover:text-white"><X size={17} /></button>
                        </div>
                        <div className="max-h-[68vh] overflow-y-auto">{renderDocumentList(selectedSection.documents, "Clarification Document")}</div>
                        <div className="flex items-center justify-between gap-4 border-t border-[#e5e1d9] bg-white px-6 py-5 sm:px-8">
                            <button type="button" onClick={() => setSelectedSection(null)} className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777] transition-colors hover:text-[#20235A]">Back to {selectedResource.title}</button>
                            <button type="button" onClick={closeAllModals} className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777] transition-colors hover:text-[#20235A]">Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* DOCUMENT / PDF MODAL */}
            {selectedDocument && (
                <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-[#11162f]/90 px-3 py-4 backdrop-blur-sm sm:px-6 sm:py-6" onClick={closeDocument}>
                    <div role="dialog" aria-modal="true" className="relative flex h-[94vh] w-full max-w-[1250px] flex-col overflow-hidden bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
                        <div className="flex min-h-[64px] items-center justify-between gap-4 border-b border-[#e5e1d9] bg-[#20235A] px-4 sm:px-6">
                            <div className="min-w-0">
                                <span className="block truncate font-serif text-[16px] text-white sm:text-[18px]">{selectedDocument.title}</span>
                                <span className="block font-sans text-[8px] uppercase tracking-[0.14em] text-white/45">NCERC Document Viewer</span>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                                <a href={selectedDocument.href} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 border border-[#D2B87C]/50 px-3 py-2 font-sans text-[9px] font-semibold uppercase tracking-[0.1em] text-[#D2B87C] no-underline transition-colors hover:bg-[#D2B87C] hover:text-[#20235A] sm:flex"><span>Open in New Tab</span><ArrowUpRight size={14} /></a>
                                <button type="button" onClick={closeDocument} aria-label="Close document viewer" className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:bg-white hover:text-[#20235A]"><X size={17} /></button>
                            </div>
                        </div>
                        <div className="min-h-0 flex-1 bg-[#f2f2f0]">
                            {isPdf(selectedDocument.href) ? (
                                <iframe title={selectedDocument.title} src={selectedDocument.href} className="h-full w-full border-0" />
                            ) : (
                                <div className="flex h-full items-center justify-center p-6 text-center">
                                    <div className="max-w-[560px]">
                                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center bg-[#20235A] text-[#D2B87C]"><FileText size={24} /></div>
                                        <h3 className="font-serif text-[24px] text-[#20235A]">This file cannot be previewed in the browser.</h3>
                                        <p className="mt-3 font-sans text-[13px] leading-[1.8] text-[#777]">This document is provided as a {selectedDocument.href.toLowerCase().includes(".xlsx") ? "spreadsheet" : selectedDocument.href.toLowerCase().includes(".zip") ? "ZIP archive" : "document"}. Use the button below to open it in a new tab.</p>
                                        <a href={selectedDocument.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 bg-[#20235A] px-6 py-4 font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-white no-underline transition-colors hover:bg-[#D2B87C] hover:text-[#20235A]"><span>Open File</span><ArrowUpRight size={17} /></a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <FooterSection />
        </>
    );
};