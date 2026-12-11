import BankingPartnerSlider from "@/components/sections/BankingPartnerSlider";

const bankingPartners = [
  { id: 1, name: "Axis Bank", logo: "/Services-images/Axis-bank.webp" },
  { id: 2, name: "IDFC First Bank", logo: "/Services-images/icici-bank.webp" },
  { id: 3, name: "Prodigy Finance", logo: "/Services-images/IDFC-Bank.webp" },
  { id: 4, name: "Credila", logo: "/Services-images/Credila.webp" },
  { id: 5, name: "Fincare Small Finance Bank", logo: "/Services-images/Gyandhan.webp" },
  { id: 6, name: "Fincare Small Finance Bank", logo: "/Services-images/Nomad-credit.webp" },
  { id: 7, name: "Fincare Small Finance Bank", logo: "/Services-images/Prodigy-finance.webp" },
  { id: 8, name: "Fincare Small Finance Bank", logo: "/Services-images/Auxilo-2.webp" },
  { id: 9, name: "Fincare Small Finance Bank", logo: "/Services-images/Avanse.webp" },
  { id: 10, name: "Fincare Small Finance Bank", logo: "/Services-images/UNION-BANK-2.webp" },
  { id: 11, name: "Fincare Small Finance Bank", logo: "/Services-images/TATA-Capital.webp" },
];

export default function BankingPartners() {
  return (
    <BankingPartnerSlider
      title="Our"
      highlightText="Banking Partners"
      data={bankingPartners}
    />
  );
}