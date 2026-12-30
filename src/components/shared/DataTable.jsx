import { Search, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DataTable({ columns, data, onSearch, placeholder = "Search...", actions }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="glass-card overflow-hidden"
    >
      {/* Table Toolbar */}
      <div className="px-8 py-6 border-b border-white/07 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
          <input
            type="text"
            placeholder={placeholder}
            onChange={(e) => onSearch && onSearch(e.target.value)}
            className="w-full bg-white/04 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/30 focus:outline-none focus:border-orange-500/50 transition-all text-[14px]"
          />
        </div>
        {actions && (
          <div className="flex items-center gap-3">
            {actions}
          </div>
        )}
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="gov-table w-full">
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th key={i} className={col.className || ""}>{col.label}</th>
              ))}
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/05">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-white/02 transition-colors">
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className={col.cellClassName || ""}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
                <td className="text-right">
                  <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="text-center py-16 text-white/40">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-8 py-5 border-t border-white/07 flex items-center justify-between bg-white/02">
        <p className="text-[13px] text-white/40">Showing {data.length} records</p>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white/10 rounded-lg text-white/50 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent">
            <ChevronLeft size={16} />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-lg text-white/50 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
