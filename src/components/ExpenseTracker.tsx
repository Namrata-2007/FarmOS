import React, { useState } from 'react';
import {
  Wallet,
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart as PieIcon,
  Tag,
  Calendar,
  Layers,
} from 'lucide-react';
import { ExpenseItem, RevenueItem, ExpenseCategory } from '../types';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

interface ExpenseTrackerProps {
  expenses: ExpenseItem[];
  revenues: RevenueItem[];
  onAddExpense: (exp: ExpenseItem) => void;
  onAddRevenue: (rev: RevenueItem) => void;
}

const CATEGORIES: ExpenseCategory[] = [
  'Seeds',
  'Fertilizer',
  'Pesticides',
  'Labor',
  'Equipment/Fuel',
  'Water/Electricity',
  'Transport',
  'Other',
];

const COLORS = ['#2d4f3c', '#a4d65e', '#b45309', '#475569', '#3b82f6', '#10b981', '#f59e0b', '#64748b'];

export const ExpenseTracker: React.FC<ExpenseTrackerProps> = ({
  expenses,
  revenues,
  onAddExpense,
  onAddRevenue,
}) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [category, setCategory] = useState<ExpenseCategory>('Fertilizer');
  const [amount, setAmount] = useState<number>(3500);
  const [description, setDescription] = useState<string>('');
  const [fieldName, setFieldName] = useState<string>('Plot A - Tomato');

  const totalExpense = expenses.reduce((sum, item) => sum + item.amountINR, 0);
  const totalRevenue = revenues.reduce((sum, item) => sum + item.totalAmountINR, 0);
  const netProfit = totalRevenue - totalExpense;

  // Group expenses by category for Pie Chart
  const expenseByCategory = CATEGORIES.map((cat) => {
    const sum = expenses
      .filter((e) => e.category === cat)
      .reduce((acc, curr) => acc + curr.amountINR, 0);
    return { name: cat, value: sum };
  }).filter((item) => item.value > 0);

  const pnlData = [
    { name: 'Total Revenue', amount: totalRevenue, fill: '#2d4f3c' },
    { name: 'Total Expenses', amount: totalExpense, fill: '#ef4444' },
    { name: 'Net Profit', amount: netProfit > 0 ? netProfit : 0, fill: '#a4d65e' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;

    const newExp: ExpenseItem = {
      id: `exp-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      category,
      amountINR: Number(amount),
      description: description || `${category} expense logged`,
      fieldName,
    };

    onAddExpense(newExp);
    setShowModal(false);
    setDescription('');
  };

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <Wallet className="w-4 h-4" /> Financial Ledger
            </div>
            <h1 className="text-2xl font-black text-white">
              Farm Expense Management & Profit/Loss Analytics
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              Tracks seeds, fertilizers, labor, machinery fuel, and crop sale receipts for clear net margin calculation.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2.5 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-xs shrink-0"
          >
            <Plus className="w-4 h-4 text-[#1e2e25]" />
            <span>Log New Expense</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200/90 rounded-2xl p-5 text-center shadow-xs">
          <div className="text-xs text-[#5c6f62] font-bold uppercase">Total Harvest Revenue</div>
          <div className="text-2xl font-black text-[#2d4f3c] mt-1">
            ₹{totalRevenue.toLocaleString()}
          </div>
          <div className="text-[10px] text-[#2d4f3c] font-bold mt-0.5">2 Sale Transactions</div>
        </div>

        <div className="bg-white border border-gray-200/90 rounded-2xl p-5 text-center shadow-xs">
          <div className="text-xs text-[#5c6f62] font-bold uppercase">Total Farm Expenses</div>
          <div className="text-2xl font-black text-rose-600 mt-1">
            ₹{totalExpense.toLocaleString()}
          </div>
          <div className="text-[10px] text-[#5c6f62] font-semibold mt-0.5">{expenses.length} Expense Logs</div>
        </div>

        <div className="bg-white border border-gray-200/90 rounded-2xl p-5 text-center shadow-xs">
          <div className="text-xs text-[#5c6f62] font-bold uppercase">Net Estimated Profit</div>
          <div
            className={`text-2xl font-black mt-1 ${
              netProfit >= 0 ? 'text-[#2d4f3c]' : 'text-rose-600'
            }`}
          >
            ₹{netProfit.toLocaleString()}
          </div>
          <div className="text-[10px] text-[#2d4f3c] font-bold mt-0.5">
            {totalRevenue > 0 ? `${((netProfit / totalRevenue) * 100).toFixed(1)}% Profit Margin` : '0% Margin'}
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Pie Chart: Expense Breakdown (6 cols) */}
        <div className="lg:col-span-6 bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs">
          <h3 className="font-extrabold text-[#1e2e25] text-sm mb-4 flex items-center gap-2">
            <PieIcon className="w-4 h-4 text-[#2d4f3c]" /> Expense Category Distribution
          </h3>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Amount']}
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', color: '#1e2e25', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Revenue vs Expense (6 cols) */}
        <div className="lg:col-span-6 bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs">
          <h3 className="font-extrabold text-[#1e2e25] text-sm mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#2d4f3c]" /> Revenue vs Expense Comparison
          </h3>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pnlData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" stroke="#5c6f62" fontSize={11} tickLine={false} />
                <YAxis stroke="#5c6f62" fontSize={11} tickLine={false} />
                <Tooltip
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'INR']}
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', color: '#1e2e25', fontSize: '12px' }}
                />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                  {pnlData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Transaction Log Table */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs">
        <h3 className="text-lg font-black text-[#1e2e25] mb-4">Financial Transaction History</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#2d3a31]">
            <thead className="bg-[#f8faf9] text-[#5c6f62] uppercase font-bold text-[10px] tracking-wider border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Plot Field</th>
                <th className="py-3 px-4 text-right">Amount (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/80">
              {expenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-[#f8faf9] transition-colors">
                  <td className="py-3 px-4 text-[#5c6f62] font-semibold">{exp.date}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#f0f9ea] text-[#2d4f3c] border border-[#c4e8aa]">
                      {exp.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#1e2e25] font-bold">{exp.description}</td>
                  <td className="py-3 px-4 text-[#5c6f62] font-semibold">{exp.fieldName}</td>
                  <td className="py-3 px-4 text-right font-black text-rose-600">
                    -₹{exp.amountINR.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Expense Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-black text-[#1e2e25]">Log Farm Expense</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[#5c6f62] font-bold block mb-1">Expense Category:</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                  className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[#5c6f62] font-bold block mb-1">Amount (₹):</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
                  required
                />
              </div>

              <div>
                <label className="text-[#5c6f62] font-bold block mb-1">Target Field Plot:</label>
                <input
                  type="text"
                  value={fieldName}
                  onChange={(e) => setFieldName(e.target.value)}
                  className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
                />
              </div>

              <div>
                <label className="text-[#5c6f62] font-bold block mb-1">Description / Notes:</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. 5 bags of organic fertilizer purchased"
                  className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 bg-[#e8ede9] hover:bg-[#dce3dd] text-[#1e2e25] font-bold rounded-xl border border-[#d2dcd4]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl shadow-xs"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
