import ServicesProcessSlider from '@/components/sections/ServicesProcessSlider';

const metaStayData = [
  { id: 1, title: 'Enquire', icon: '/Services-images/Enquire-call.svg' },
  { id: 2, title: 'Shortlist', icon: '/Services-images/Comapre&choose.svg' },
  { id: 3, title: 'Confirmation', icon: '/Services-images/Approve-Badge.svg' },
  { id: 4, title: 'Deposit', icon: '/Services-images/Money_bag.svg' },
  { id: 5, title: 'Settle', icon: '/Services-images/Get-flight-ops.svg'},
  
];

export default function MetaStayProcess() {
  return (
    <ServicesProcessSlider     
      highlightText="MetaStay"
      title="Process"
      highlightPosition='start'
      data={metaStayData}
      slidesPerView={5}
    />  
  );
}