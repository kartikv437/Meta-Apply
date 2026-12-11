import { FormSchema } from "@/components/forms/DynamicLeadForm"
// ↑ your existing FormSchema type — same one DynamicLeadForm expects

export interface LpBullet {
  label: string
}

export interface LpHeroData {
  headline: string
  subheadline: string
  bgImage: string      // e.g. '/images/lp/europe/hero-bg.jpg'
  girlImage?: string   // e.g. '/images/lp/europe/girl.png'
  cardLabel?: string   // "UG & PG Programmes" — omit to hide card
  bullets?: LpBullet[]
  formTitle?: string   // defaults to "Apply Now"
  formSchema: FormSchema
}