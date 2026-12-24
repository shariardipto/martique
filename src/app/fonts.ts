import { Caprasimo, Hind_Siliguri, Poppins } from "next/font/google";

const caprasimo = Caprasimo({ subsets: ["latin"], weight: "400", variable: "--font-caprasimo" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });
// Only for the taka sign. The browser downloads it when a ৳ is on the page.
const taka = Hind_Siliguri({ subsets: ["bengali"], weight: ["500", "700"], variable: "--font-taka", preload: false });

export const fonts = `${caprasimo.variable} ${poppins.variable} ${taka.variable}`;
