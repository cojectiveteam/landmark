"use client";

const transactions = [
    { slNo: 1, name: 'RK NARAYANAN', mobile: '+91 987654321', email: 'narayanan@gmail.com', totalAmount: '500000', balanceAmount: '700000', status: 'APPROVED' },
    // Add more mock data as needed
];

export default function TransactionHistory() {
    return (
        <div className="flex flex-col flex-1 ">
            {/* Red Header Tag */}
            <div className="bg-accent text-white py-2 px-6 w-fit font-bold uppercase text-lg z-0 relative rounded-tl-[20px] "  >
                <div>Transaction</div>
                <div>History</div>
            </div>

            {/* Table Container */}
            <div className="-mt-1 z-10 w-full overflow-hidden rounded-br-[20px] shadow-sm border-[0.33px] border-accent bg-white">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-accent text-white text-xs font-bold uppercase">
                            <th className="py-3 px-4 font-bold">Sl No</th>
                            <th className="py-3 px-4 font-bold">Name</th>
                            <th className="py-3 px-4 font-bold">Mobile</th>
                            <th className="py-3 px-4 font-bold">Email</th>
                            <th className="py-3 px-4 font-bold">Total Amount</th>
                            <th className="py-3 px-4 font-bold">Balance Amount</th>
                            <th className="py-3 px-4 font-bold">Status</th>
                        </tr>
                    </thead>
                    <tbody className="text-xs font-semibold text-gray-600">
                        {transactions.map((tx, index) => (
                            <tr key={index} className="border-b border-gray-300 last:border-b-0">
                                <td className="py-4 px-4">{tx.slNo}</td>
                                <td className="py-4 px-4 uppercase">{tx.name}</td>
                                <td className="py-4 px-4">{tx.mobile}</td>
                                <td className="py-4 px-4">{tx.email}</td>
                                <td className="py-4 px-4">{tx.totalAmount}</td>
                                <td className="py-4 px-4">{tx.balanceAmount}</td>
                                <td className="py-4 px-4 text-green-600 uppercase">{tx.status}</td>
                            </tr>
                        ))}
                        {/* Empty rows to mimic the screenshot height if needed */}
                        <tr className="border-b border-gray-300 h-10"><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
                        <tr className="border-b border-gray-300 h-10"><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
