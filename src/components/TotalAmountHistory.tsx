"use client";

export default function TotalAmountHistory({ totalAmount, creditAmount, pendingAmount }: { totalAmount: string, creditAmount: string, pendingAmount: string }) {
    return (
        <div className="flex flex-col relative">
            {/* Red Header - Overlapping */}
            <div className="bg-accent text-white p-6 pb-12 w-48 font-bold uppercase text-lg leading-tight z-0 rounded-tl-[20px]">
                <div>Total</div>
                <div>Amount</div>
                <div>History</div>
            </div>

            {/* White Card */}
            <div className="bg-white px-8 py-8 w-64 -mt-8 z-10 shadow-sm border-[0.33px] border-accent rounded-bl-xl rounded-br-[20px] relative flex flex-col gap-6 ml-5 ">
                <div className="flex flex-col">
                    <span className="text-gray-500 font-bold text-xs uppercase">Total Amount</span>
                    <span className="text-3xl text-gray-800 font-medium border-b border-gray-300 pb-2">{totalAmount}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-gray-500 font-bold text-xs uppercase">Credit Amount</span>
                    <span className="text-3xl text-gray-800 font-medium border-b border-gray-300 pb-2">{creditAmount}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-gray-500 font-bold text-xs uppercase">Pending Aount</span>
                    <span className="text-3xl text-gray-800 font-medium border-b border-gray-300 pb-2">{pendingAmount}</span>
                </div>
            </div>
        </div>
    );
}
