'use client';

import { LunchOrder, formatDate, getWeekday, getPaymentMethod, todayStr } from '@/lib/types';

interface Props {
  order: LunchOrder;
  onConfirm: (options: { refund: boolean }) => void;
  onCancel: () => void;
}

export default function DeleteOrderModal({ order, onConfirm, onCancel }: Props) {
  const method = getPaymentMethod(order);
  const isBalance = method === 'balance';
  const isPast = order.date < todayStr();

  const deleteOnlyButton = (
    <button
      key="no-refund"
      className="btn btn-block"
      onClick={() => onConfirm({ refund: false })}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        padding: '12px 14px',
        background: isPast ? 'var(--color-danger)' : 'var(--color-bg-input)',
        color: isPast ? 'white' : 'var(--color-text)',
        border: isPast ? 'none' : '1px solid var(--color-border)',
      }}
    >
      <span style={{ fontSize: 14, fontWeight: 700 }}>🗑️ 僅刪除紀錄（不退款）</span>
      <span style={{ fontSize: 11, opacity: isPast ? 0.9 : 0.7 }}>
        保留目前儲值金餘額（適合清除舊資料）
      </span>
    </button>
  );

  const refundButton = (
    <button
      key="refund"
      className="btn btn-block"
      onClick={() => onConfirm({ refund: true })}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        padding: '12px 14px',
        background: !isPast ? 'var(--color-danger)' : 'var(--color-tint-warning)',
        color: !isPast ? 'white' : 'var(--color-warning)',
        border: !isPast ? 'none' : '1px solid var(--color-warning)',
      }}
    >
      <span style={{ fontSize: 14, fontWeight: 700 }}>
        ↩️ 刪除並退回儲值金 +${order.totalAmount.toLocaleString()}
      </span>
      <span style={{ fontSize: 11, opacity: !isPast ? 0.9 : 0.85 }}>
        點錯取消，金額退回給 {order.user}
      </span>
    </button>
  );

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--color-bg-card)',
          width: '100%',
          maxWidth: 480,
          borderRadius: '16px 16px 0 0',
          padding: 20,
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold">刪除訂單</h2>
          <button
            onClick={onCancel}
            className="btn btn-ghost"
            style={{ fontSize: 20, padding: '2px 8px' }}
          >
            ×
          </button>
        </div>

        <div
          className="mb-3 p-3"
          style={{ background: 'var(--color-bg-input)', borderRadius: 10 }}
        >
          <p className="text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>
            {formatDate(order.date)} ({getWeekday(order.date)}) · {order.user}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold">{order.restaurant}</span>
            <span className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>
              ${order.totalAmount.toLocaleString()}
            </span>
          </div>
          {order.itemsText && (
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              {order.itemsText}
            </p>
          )}
        </div>

        {isBalance ? (
          <>
            {isPast && (
              <div
                className="mb-3 p-3 text-xs"
                style={{
                  background: 'var(--color-tint-warning)',
                  color: 'var(--color-warning)',
                  borderRadius: 8,
                  lineHeight: 1.5,
                }}
              >
                ⚠️ 這是過去日期的舊紀錄。如果這餐已經吃過、只是要清理紀錄，請選「僅刪除紀錄（不退款）」，才不會多退儲值金。
              </div>
            )}
            <div className="flex flex-col gap-2">
              {isPast ? (
                <>
                  {deleteOnlyButton}
                  {refundButton}
                </>
              ) : (
                <>
                  {refundButton}
                  {deleteOnlyButton}
                </>
              )}
              <button
                className="btn btn-block mt-1"
                onClick={onCancel}
                style={{ fontSize: 14 }}
              >
                取消
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-xs mb-4" style={{ color: 'var(--color-text-secondary)' }}>
              此筆為{method === 'cash' ? '現金付款' : '未付款'}訂單，刪除不會影響儲值金餘額。
            </p>
            <div className="flex gap-2">
              <button className="btn flex-1" onClick={onCancel} style={{ fontSize: 14 }}>
                取消
              </button>
              <button
                className="btn flex-1"
                onClick={() => onConfirm({ refund: false })}
                style={{
                  fontSize: 14,
                  background: 'var(--color-danger)',
                  color: 'white',
                  border: 'none',
                }}
              >
                確定刪除
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
