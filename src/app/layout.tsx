import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
export const metadata: Metadata={metadataBase:new URL("https://siliqon-semiconductors.github.io"),title:{default:"Silliqon Semiconductors | Engineering the Next Generation of Silicon",template:"%s | Silliqon Semiconductors"},description:"Advanced semiconductor architectures, digital hardware, and silicon IP.",openGraph:{title:"Silliqon Semiconductors",description:"Engineering the next generation of silicon.",url:"https://siliqon-semiconductors.github.io",siteName:"Silliqon Semiconductors",type:"website"},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Nav/><main>{children}</main><Footer/></body></html>}
