import Image from "next/image";
import LeadsBarChart from "@/components/LeadsBarChart";
import LeadsPieChart from "@/components/LeadsPieChart";
import TotalAmountHistory from "@/components/TotalAmountHistory";
import TransactionHistory from "@/components/TransactionHistory";

const menu = [
  {
    title: "Customers",

  },
  {
    title: "Products",

  },
  {
    title: "Orders",

  },
  {
    title: "Settings",

  },
]



export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="flex min-h-screen bg-[#DCDDDE] ">
        {/* First Column */}
        <div className="w-full flex flex-col ">
          <div className="w-full bg-white pt-10 pl-15 uppercase text-accent text-5xl border-b-5 border-accent">Landmark</div>
          <div className="flex flex-col pl-15 pt-10 gap-30">
            {/* First Row */}
            <div className="flex gap-10 items-end ">
              <div className="text-accent text-8xl font-bold flex flex-col leading-19 gap-4 ">
                <div>Hello</div>
                <div>Amirreza</div>
              </div>
              <div className="flex flex-col flex-1">
                <div className="text-3xl bg-accent uppercase text-white font-medium self-end pl-15 pr-20 py-1 rounded-tl-[40px]">Your Data</div>
                <div className="flex flex-wrap gap-x-10 gap-y-3  bg-white border-[0.33px] border-accent py-4 pl-8 text-2xl text-text font-semibold rounded-tl-[40px]" >
                  <div className="flex gap-x-8">
                    <span className="pr-8 border-r-[0.33px] border-[#808285]">Total Leads 00</span>
                    <span className="pr-8 border-r-[0.33px] border-[#808285]">Total Leads 00</span>
                    <span className="pr-8 border-r-[0.33px] border-[#808285]">Total Leads 00</span>
                  </div>
                  <div className="w-full h-[0.33px] bg-[#808285]" />
                  <div className="flex gap-x-10">
                    <span className="pr-8 border-r-[0.33px] border-[#808285]">Total Leads 00</span>
                    <span className="pr-8 border-r-[0.33px] border-[#808285]">Total Leads 00</span>

                  </div>


                </div>
              </div>
            </div>
            {/* End of First Row */}

            {/* Second Row */}
            <div className="grid grid-cols-2 grid-rows-auto gap-8">
              <LeadsBarChart />
              <LeadsPieChart title="Team leader leaed status" pendingLeads={80} assignedLeads={20} />
              <LeadsPieChart title="Telecaller lead status" pendingLeads={75} assignedLeads={25} />
              <LeadsPieChart title="Transported lead status" pendingLeads={60} assignedLeads={40} />
              <LeadsPieChart title="Sales lead status" pendingLeads={95} assignedLeads={5} />
              <LeadsPieChart title="CRM lead status" pendingLeads={95} assignedLeads={5} />

            </div>
            {/* End of Second Row */}

            {/* Third Row */}
            <div className="flex gap-10 items-start pb-10">
              <TotalAmountHistory totalAmount="00" creditAmount="00" pendingAmount="00" />
              <TransactionHistory />
            </div>
            {/* End of Third Row */}
          </div>
          <div className="flex flex-col text-[170px] uppercase font-bold text-[#F0F0F0] stroke-[1.33px] stroke-[#c7c7c7] leading-32 pl-5">
            <div>Dashboard</div>
            <div>Management</div>
          </div>
        </div>

        {/* End of First Column */}

        {/* Second Column */}
        <div className="max-w-max  ">
          <div className="relative min-h-screen w-full flex gap-5 pt-24 pl-34 pb-24 text-white uppercase isolate [clip-path:inset(-100vh_0_0_-100vw)]  ">
            <Image src="/imges/shape.svg" width={3061.28} height={3659.01} alt="Sidebar Shape" className="absolute  top-0 right-0 -z-10 scale-395 translate-x-[146%]" priority />
            <div className="flex flex-col  items-end gap-34">
              {/* Name */}
              <div className="bg-accent px-4 py-3 max-w-66 min-w-66 border-[0.32px] border-[#2E0000] rounded-t-lg font-semibold">Name</div>
              {/* End of Name */}

              {/* Menu */}
              <div className="flex flex-col min-w-85 divide-y divide-[#D71920] border-y border-[#D71920] font-semibold ">
                {menu.map((item) => (
                  <div key={item.title} className="bg-[#B21A1F] py-5 px-6">{item.title}</div>
                ))}
              </div>
              {/* End of Menu */}
            </div>
            <div className="mt-45" >
              <div className="text-9xl font-bold whitespace-nowrap [writing-mode:vertical-rl] rotate-180 text-[#94070A] leading-26">Real Estate</div>
            </div>
          </div>
        </div>
        {/* End of Second Column */}


        {/*  */}
      </section>
    </main >
  );
}
