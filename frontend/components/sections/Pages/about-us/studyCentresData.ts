export type StudyCenter = {
    id: number;
    city: string;
    state: string;
    phone: string;
    address: string;
    image: string;
};

export const studyCentres: StudyCenter[] = [
    {
        id: 1,
        city: "Ahmedabad",
        state: "Gujarat",
        phone: "+91- 7428007217",
        address:
            "Unit No 204, 2nd Floor, D & C Dynasty, CG Road, Ahmedabad, Gujarat - 380009",
        image: "/centres/Ahmedabad.webp",
    },
    {
        id: 2,
        city: "Bengaluru",
        state: "Karnataka",
        phone: "+91- 7428006970",
        address:
            "Ground Floor, Phoenix Pinnacle Building, Ulsoor Road, Bengaluru, Karnataka - 560042",
        image: "/centres/Bengaluru.webp",
    },
    {
        id: 3,
        city: "Hyderabad",
        state: "Telangana",
        phone: "+91- 9818016958",
        address:
            "2nd Floor, ANK Towers, Raj Bhavan Rd, Somajiguda, Hyderabad, Telangana - 500082",
        image: "/centres/Hyderabad.webp",
    },
    {
        id: 4,
        city: "Jaipur",
        state: "Rajasthan",
        phone: "+91- 9818016811",
        address:
            "2nd Floor, PG Tower, Opposite Glass Factory, Main Tonk Road, Jaipur, Rajasthan - 302015",
        image: "/centres/Rajasthan.webp",
    },
    {
        id: 5,
        city: "Kolkata",
        state: "West Bengal",
        phone: "+91- 9818017516",
        address:
            "3rd Floor, Kankaria Centre, Russel St, Park Street area, Kolkata, West Bengal - 700071",
        image: "/centres/Kolkata.webp",
    },
    {
        id: 6,
        city: "Noida",
        state: "Uttar Pradesh",
        phone: "+91- 7428697327",
        address:
            "Ground Floor, Plot No.A-67, Sector-64, Gautam Buddh Nagar, Noida, Uttar Pradesh - 201301",
        image: "/centres/Noida.webp",
    },
    {
        id: 7,
        city: "Pune",
        state: "Maharashtra",
        phone: "+91- 9818018968",
        address:
            "Plot No 314, C.T.S. No. 930, Shop No. 16 &amp;17, Aditya Centeegra, Shivaji Nagar, F.C Road, Pune, Maharashtra - 411004",
        image: "/centres/Pune.webp",
    },
];