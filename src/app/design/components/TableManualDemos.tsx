'use client';

import { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

const INVOICES = [
  { invoice: 'INV001', paymentStatus: 'Paid', totalAmount: '$250.00', paymentMethod: 'Credit Card' },
  { invoice: 'INV002', paymentStatus: 'Pending', totalAmount: '$150.00', paymentMethod: 'PayPal' },
  { invoice: 'INV003', paymentStatus: 'Unpaid', totalAmount: '$350.00', paymentMethod: 'Bank Transfer' },
];

const PRODUCTS = [
  { name: 'Wireless Mouse', price: '$29.99' },
  { name: 'Mechanical Keyboard', price: '$129.99' },
  { name: 'USB-C Hub', price: '$49.99' },
];

export function TableBasicDemo() {
  return (
    <div className="w-full rounded-[12px] border border-white/10 overflow-hidden">
      <Table>
        <TableCaption>최근 청구서 목록</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {INVOICES.map((inv) => (
            <TableRow key={inv.invoice}>
              <TableCell className="font-medium">{inv.invoice}</TableCell>
              <TableCell>{inv.paymentStatus}</TableCell>
              <TableCell>{inv.paymentMethod}</TableCell>
              <TableCell className="text-right">{inv.totalAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function TableFooterDemo() {
  return (
    <div className="w-full rounded-[12px] border border-white/10 overflow-hidden">
      <Table>
        <TableCaption>최근 청구서 목록</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {INVOICES.map((inv) => (
            <TableRow key={inv.invoice}>
              <TableCell className="font-medium">{inv.invoice}</TableCell>
              <TableCell>{inv.paymentStatus}</TableCell>
              <TableCell>{inv.paymentMethod}</TableCell>
              <TableCell className="text-right">{inv.totalAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">$750.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}

function RowActionMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block">
      <Button variant="ghost" size="sm" className="size-8 p-0" onClick={() => setOpen((v) => !v)}>
        <MoreHorizontal size={16} />
        <span className="sr-only">Open menu</span>
      </Button>
      {open && (
        <div className="absolute right-0 top-full mt-1 z-10 min-w-[120px] rounded-[8px] border border-white/15 bg-[#191919] py-1 shadow-xl">
          {['Edit', 'Duplicate', 'Delete'].map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setOpen(false)}
              className={`w-full px-3 py-2 text-left text-[13px] hover:bg-white/5 ${label === 'Delete' ? 'text-red-400' : 'text-white/80'}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function TableActionsDemo() {
  return (
    <div className="w-full rounded-[12px] border border-white/10 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PRODUCTS.map((p) => (
            <TableRow key={p.name}>
              <TableCell className="font-medium">{p.name}</TableCell>
              <TableCell>{p.price}</TableCell>
              <TableCell className="text-right">
                <RowActionMenu />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export const TABLE_TSX_SOURCE = `'use client'

import * as React from "react"
import { cn } from "@/lib/utils"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table data-slot="table" className={cn("w-full caption-bottom text-sm", className)} {...props} />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b [&_tr]:border-white/10", className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-white/10 bg-[var(--bg900)] font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn("border-b border-white/10 transition-colors hover:bg-white/5", className)}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn("h-10 px-3 text-left align-middle font-medium text-white/60", className)}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td data-slot="table-cell" className={cn("px-3 py-3 align-middle text-white/90", className)} {...props} />
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-4 text-sm text-white/40", className)} {...props} />
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }`;

export const TABLE_BASIC_CODE = `import {
  Table, TableBody, TableCaption, TableCell,
  TableHead, TableHeader, TableRow,
} from "@/app/design/components/table"

<Table>
  <TableCaption>최근 청구서 목록</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell>Credit Card</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`;

export const TABLE_COMPOSITION = `Table
├── TableCaption
├── TableHeader
│   └── TableRow
│       ├── TableHead
│       ├── TableHead
│       └── TableHead
├── TableBody
│   └── TableRow
│       ├── TableCell
│       ├── TableCell
│       └── TableCell
└── TableFooter
    └── TableRow
        ├── TableCell
        └── TableCell`;

export const TABLE_FOOTER_CODE = `import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/app/design/components/table"

<Table>
  <TableHeader>...</TableHeader>
  <TableBody>...</TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={3}>Total</TableCell>
      <TableCell className="text-right">$750.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`;

export const TABLE_ACTIONS_CODE = `import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/app/design/components/table"

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Product</TableHead>
      <TableHead>Price</TableHead>
      <TableHead className="text-right">Actions</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">Wireless Mouse</TableCell>
      <TableCell>$29.99</TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="sm">···</Button>
        {/* DropdownMenu 와 조합 가능 — Dropdown 가이드 참고 */}
      </TableCell>
    </TableRow>
  </TableBody>
</Table>`;

export const TABLE_DATA_TABLE_NOTE = `/* Data Table — @tanstack/react-table 과 조합
   프로젝트에 @tanstack/react-table 이 설치되어 있습니다.

   import { useReactTable, getCoreRowModel, flexRender } from "@tanstack/react-table"
   import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/app/design/components/table"

   const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() })

   <Table>
     <TableHeader>
       {table.getHeaderGroups().map(hg => (
         <TableRow key={hg.id}>
           {hg.headers.map(h => (
             <TableHead key={h.id}>{flexRender(h.column.columnDef.header, h.getContext())}</TableHead>
           ))}
         </TableRow>
       ))}
     </TableHeader>
     <TableBody>
       {table.getRowModel().rows.map(row => (
         <TableRow key={row.id}>
           {row.getVisibleCells().map(cell => (
             <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
           ))}
         </TableRow>
       ))}
     </TableBody>
   </Table>
*/`;
