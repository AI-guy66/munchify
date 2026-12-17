import { Award, Tag, X } from 'lucide-react';
import {
  DEALS,
  DealOffer,
  formatKES,
  MENU_ITEMS,
  MenuItem,
} from '../data/menuData';
import { OrderRecord } from '../types/cart';

interface DealsAndRewardsModalProps {
  activeTab: 'deals' | 'rewards' | null;
  onClose: () => void;
  onSwitchTab: (tab: 'deals' | 'rewards') => void;
  onApplyDealCode: (code: string) => void;
  onAddLinkedItem: (item: MenuItem) => void;
  onTrackOrder: (order: OrderRecord) => void;
  rewardPoints: number;
  orderHistory: OrderRecord[];
}

export function DealsAndRewardsModal({
  activeTab,
  onClose,
  onSwitchTab,
  onApplyDealCode,
  onAddLinkedItem,
  onTrackOrder,
  rewardPoints,
  orderHistory,
}: DealsAndRewardsModalProps) {
  if (!activeTab) return null;

  const handleClaimDeal = (deal: DealOffer) => {
    if (deal.linkedItemId) {
      const item = MENU_ITEMS.find((m) => m.id === deal.linkedItemId);
      if (item) {
        onAddLinkedItem(item);
        onClose();
        return;
      }
    }
    onApplyDealCode(deal.code);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Munchify Deals and Rewards"
    >
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E6E3DD] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#F8F7F5] rounded-lg">
            <button
              type="button"
              onClick={() => onSwitchTab('deals')}
              className={`px-3 sm:px-4 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'deals'
                  ? 'bg-[#202124] text-white'
                  : 'text-[#5F6368] hover:text-[#202124]'
              }`}
            >
              Active Deals
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('rewards')}
              className={`px-3 sm:px-4 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'rewards'
                  ? 'bg-[#202124] text-white'
                  : 'text-[#5F6368] hover:text-[#202124]'
              }`}
            >
              Munchify Rewards
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close deals and rewards"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {activeTab === 'deals' ? (
            <>
              <p className="text-sm text-[#5F6368]">
                Apply a deal directly to your bag or add featured value boxes with one click.
              </p>
              {DEALS.map((deal) => (
                <div
                  key={deal.id}
                  className="p-4 rounded-xl border border-[#E6E3DD] bg-[#F8F7F5] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E4002B] mb-1">
                      <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Code: {deal.code}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#202124]">
                      {deal.title}
                    </h3>
                    <p className="text-xs text-[#5F6368] mt-0.5">
                      {deal.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleClaimDeal(deal)}
                    className="px-5 py-2.5 rounded-full bg-[#E4002B] hover:bg-[#C20024] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {deal.linkedItemId ? 'Add KES 950 Box' : 'Apply Offer'}
                  </button>
                </div>
              ))}
            </>
          ) : (
            <div className="space-y-6">
              <div className="p-4 sm:p-6 rounded-xl bg-[#202124] text-white flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF4D6A] mb-1">
                    Your Points Balance
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
                    {rewardPoints.toLocaleString()} PTS
                  </p>
                  <p className="text-xs text-white/75 mt-1">
                    Earn 1 point per KES 10 spent on every Munchify order.
                  </p>
                </div>
                <Award className="w-9 h-9 sm:w-10 sm:h-10 text-[#FF4D6A] shrink-0" aria-hidden="true" />
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-3">
                  Recent Order History
                </h3>
                {orderHistory.length === 0 ? (
                  <p className="text-sm text-[#5F6368] p-4 rounded-xl bg-[#F8F7F5] border border-[#E6E3DD]">
                    No past orders yet. Complete your first order to earn Munchify Rewards points.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {orderHistory.slice(0, 5).map((ord) => (
                      <div
                        key={ord.orderNumber}
                        className="p-3.5 rounded-xl border border-[#E6E3DD] flex flex-wrap items-center justify-between gap-3 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-[#202124]">
                            Order #{ord.orderNumber} · {ord.storeName}
                          </p>
                          <p className="text-xs text-[#5F6368]">
                            {ord.items.reduce((s, i) => s + i.quantity, 0)} items ·{' '}
                            {ord.createdAt}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 ml-auto">
                          <div className="text-right">
                            <p className="font-bold text-[#202124] tabular-nums">
                              {formatKES(ord.total)}
                            </p>
                            <p className="text-xs font-semibold text-[#E4002B] tabular-nums">
                              +{ord.pointsEarned} pts
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onTrackOrder(ord)}
                            className="px-3 py-1.5 rounded-full bg-[#202124] hover:bg-black text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                          >
                            Track
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
