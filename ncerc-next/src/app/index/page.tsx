import type { Metadata } from "next";
import Home from "../page";

// Tells Google that "/" is the main address, so /index is not treated as duplicate content.
export const metadata: Metadata = {
    alternates: { canonical: "https://ncerc.ac.in/" },
};

export default Home;