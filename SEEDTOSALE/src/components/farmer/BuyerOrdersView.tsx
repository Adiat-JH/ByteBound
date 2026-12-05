import React, { useState } from 'react';
import { PackageCheck, Eye, X } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type { BuyerOrderItem } from '../../data/farmerMockData';

interface BuyerOrdersViewProps {
  lang: 'bn' | 'en';
  orders: BuyerOrderItem[];
}

export const BuyerOrdersView: React.FC<BuyerOrdersViewProps> = ({ lang, orders }) => {
  const isBn = lang === 'bn';
  const [selectedOrder, setSelectedOrder] = useState<BuyerOrderItem | null>(orders[0] ?? null);

  return (
    <div className="space-y-6">
      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <PackageCheck className="w-6 h-6 text-[#245C42]" aria-hidden="true" />
            <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'ক্রেতার অর্ডার' : 'Buyer Orders'}
            </h1>
          </div>
          <Badge tone="warning" lang={lang}>
            {isBn ? 'ডেমো লেনদেনের নমুনা' : 'Illustrative Demo Orders'}
          </Badge>
        </div>

        <div className="space-y-3.5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="p-4 rounded-[12px] bg-[#F8F8F3] border border-[#E6E9E3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-[#252B26] font-bn">
                    {order.cropBn} — {order.quantityKg} কেজি
                  </span>
                  <Badge tone="success" lang="bn">
                    {order.statusBn}
                  </Badge>
                </div>
                <p className="text-sm text-[#737B73] font-en">
                  Buyer: {order.buyerName} · Total value:{' '}
                  <strong className="text-[#245C42] font-bn">
                    {formatBDT(order.totalValueBDT, 'bn')}
                  </strong>
                </p>
                <p className="text-xs text-[#737B73] font-en">
                  Agreed rate: {formatBDT(order.agreedPricePerKgBDT, 'en')}/kg · Delivery: {order.expectedDeliveryDate}
                </p>
              </div>

              <Button
                variant="outline"
                size="md"
                lang={lang}
                onClick={() => setSelectedOrder(order)}
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>{isBn ? 'বিস্তারিত দেখুন' : 'Order Details'}</span>
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {selectedOrder && (
        <Card padding="lg">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className={`text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'অর্ডারের বিস্তারিত তথ্য (ডেমো)' : 'Order Details (Demo)'}
            </h2>
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              aria-label="Close details"
              className="p-1.5 rounded-[8px] text-[#737B73] hover:bg-[#F8F8F3] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
              <dt className="text-xs text-[#737B73] font-bn">অর্ডার কোড</dt>
              <dd className="font-en font-semibold">{selectedOrder.orderCode}</dd>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
              <dt className="text-xs text-[#737B73] font-bn">ক্রেতা</dt>
              <dd className="font-en font-semibold">{selectedOrder.buyerName}</dd>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
              <dt className="text-xs text-[#737B73] font-bn">ফসল ও পরিমাণ</dt>
              <dd className="font-bn font-semibold">
                {selectedOrder.cropBn} · {selectedOrder.quantityKg} কেজি
              </dd>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
              <dt className="text-xs text-[#737B73] font-bn">মোট মূল্য (ডেমো)</dt>
              <dd className="font-bn font-bold text-[#245C42]">
                {formatBDT(selectedOrder.totalValueBDT, 'bn')}
              </dd>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
              <dt className="text-xs text-[#737B73] font-bn">সম্ভাব্য সরবরাহের তারিখ</dt>
              <dd className="font-en font-semibold">{selectedOrder.expectedDeliveryDate}</dd>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
              <dt className="text-xs text-[#737B73] font-bn">সংগ্রহের স্থান</dt>
              <dd className="font-bn font-semibold">{selectedOrder.pickupPointBn}</dd>
            </div>
          </dl>
        </Card>
      )}
    </div>
  );
};