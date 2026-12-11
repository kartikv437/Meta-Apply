import Script from "next/script";
import './lp.css'
import FormDirectScrollHandler from '@/components/lp/Formdirectscrollhandler'

export default function LpLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <FormDirectScrollHandler headerOffset={130} />
      {children}

    </>
  )
}