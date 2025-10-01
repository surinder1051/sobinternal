import { Montserrat, Poppins } from "next/font/google";
import localFont from "next/font/local";

export const montserrat = Montserrat({
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-secondary",
});

export const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--poppins",
});

 export const fontello = localFont({
    src: [
      {
        path: './fontello/fontello.woff2',
        weight: 'normal',
        style: 'normal',
      },
    ],
    variable: '--font-fontello',
    display: 'swap',
  });
  
  export const neodisplay = localFont({
    src:[
        {
          path:'./neoDisplay/NoeDisplayMedium.woff2',
          weight:'500'
        },
    ],
    variable: '--font-neodisplay',
    display: 'swap',
  });
  
