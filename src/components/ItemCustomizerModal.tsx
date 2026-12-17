import { useState } from 'react';
import { Minus, Plus, X, Check } from 'lucide-react';
import {
  COMBO_DRINKS,
  COMBO_SIDES,
  COMBO_UPCHARGE_KES,
  formatKES,
  MenuItem,
  RECIPE_STYLES,
  SAUCE_OPTIONS,
} from '../data/menuData';
import { CartItem } from '../types/cart';

interface ItemCustomizerModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToBag: (cartItem: Omit<CartItem, 'cartId'>) => void;
}

export function ItemCustomizerModal({
  item,
  onClose,
  onAddToBag,
}: ItemCustomizerModalProps) {
  const [recipeId, setRecipeId] = useState(RECIPE_STYLES[0].id);
  const [sauce, setSauce] = useState(SAUCE_OPTIONS[0]);
  const [isCombo, setIsCombo] = useState(false);
  const [comboSide, setComboSide] = useState(COMBO_SIDES[0]);
  const [comboDrink, setComboDrink] = useState(COMBO_DRINKS[0]);
  const [quantity, setQuantity] = useState(1);

  if (!item) return null;

  const selectedRecipe =
    RECIPE_STYLES.find((r) => r.id === recipeId) ?? RECIPE_STYLES[0];
  const recipeUpcharge = item.supportsRecipe ? selectedRecipe.upcharge : 0;
  const comboCost = item.supportsCombo && isCombo ? COMBO_UPCHARGE_KES : 0;
  const unitPrice = item.price + recipeUpcharge + comboCost;
  const totalPrice = unitPrice * quantity;

  const handleConfirmAdd = () => {
    onAddToBag({
      itemId: item.id,
      name: item.name,
      image: item.image,
      unitPrice,
      quantity,
      recipeStyle: item.supportsRecipe ? selectedRecipe.name : undefined,
      sauce: item.supportsSauce ? sauce : undefined,
      isCombo: item.supportsCombo ? isCombo : false,
      comboSide: item.supportsCombo && isCombo ? comboSide : undefined,
      comboDrink: item.supportsCombo && isCombo ? comboDrink : undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E6E3DD]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5F6368] truncate pr-2">
            {item.categoryLabel} · {item.calories}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close item customizer"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-5 sm:space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
            <div className="w-full sm:w-44 aspect-[4/3] rounded-xl overflow-hidden bg-[#F8F7F5] shrink-0 border border-[#E6E3DD]">
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2
                id="customizer-title"
                className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#202124] mb-1.5"
              >
                {item.name}
              </h2>
              <p className="text-sm text-[#5F6368] leading-relaxed mb-3">
                {item.description}
              </p>
              <p className="text-lg font-bold text-[#202124] tabular-nums">
                {formatKES(item.price)} base price
              </p>
            </div>
          </div>

          {/* Recipe Selection */}
          {item.supportsRecipe && (
            <div className="pt-4 border-t border-[#E6E3DD]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#202124] mb-3">
                1. Choose Your Recipe
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {RECIPE_STYLES.map((style) => {
                  const active = recipeId === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setRecipeId(style.id)}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#E4002B] bg-[#FFF5F7]'
                          : 'border-[#E6E3DD] bg-white hover:bg-[#F8F7F5]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-bold text-[#202124]">
                          {style.name}
                        </span>
                        {active && (
                          <Check className="w-4 h-4 text-[#E4002B] shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[#5F6368]">{style.note}</p>
                      {style.upcharge > 0 && (
                        <p className="text-xs font-semibold text-[#E4002B] mt-1 tabular-nums">
                          +{formatKES(style.upcharge)}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Make It a Combo */}
          {item.supportsCombo && (
            <div className="pt-4 border-t border-[#E6E3DD]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-3">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#202124]">
                    Make It a Combo Meal
                  </h3>
                  <p className="text-xs text-[#5F6368]">
                    Includes 1 regular homestyle side and a large fountain drink (+{formatKES(COMBO_UPCHARGE_KES)})
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isCombo}
                  onClick={() => setIsCombo((prev) => !prev)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCombo
                      ? 'bg-[#202124] text-white'
                      : 'bg-[#F8F7F5] text-[#202124] border border-[#E6E3DD] hover:bg-[#ECE9E2]'
                  }`}
                >
                  {isCombo ? 'Combo Added' : '+ Make Combo'}
                </button>
              </div>

              {isCombo && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 p-4 rounded-xl bg-[#F8F7F5] border border-[#E6E3DD]">
                  <div>
                    <label
                      htmlFor="combo-side-select"
                      className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                    >
                      Combo Side
                    </label>
                    <select
                      id="combo-side-select"
                      value={comboSide}
                      onChange={(e) => setComboSide(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E6E3DD] rounded-lg text-[#202124]"
                    >
                      {COMBO_SIDES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="combo-drink-select"
                      className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                    >
                      Combo Drink
                    </label>
                    <select
                      id="combo-drink-select"
                      value={comboDrink}
                      onChange={(e) => setComboDrink(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E6E3DD] rounded-lg text-[#202124]"
                    >
                      {COMBO_DRINKS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Dipping Sauce Selection */}
          {item.supportsSauce && (
            <div className="pt-4 border-t border-[#E6E3DD]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#202124] mb-3">
                Dipping Sauce Included
              </h3>
              <div className="flex flex-wrap gap-2">
                {SAUCE_OPTIONS.map((opt) => {
                  const selected = sauce === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSauce(opt)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#202124] text-white border-[#202124]'
                          : 'bg-white text-[#202124] border-[#E6E3DD] hover:bg-[#F8F7F5]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Action */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-[#E6E3DD] bg-[#F8F7F5] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
          <div className="inline-flex items-center border border-[#E6E3DD] bg-white rounded-full p-1 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 sm:w-9 text-center text-sm font-bold tabular-nums text-[#202124]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              aria-label="Increase quantity"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#202124] hover:bg-[#F8F7F5] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirmAdd}
            className="btn-animate btn-sheen flex-1 sm:flex-none px-5 sm:px-8 py-3 rounded-full bg-[#E4002B] hover:bg-[#C20024] hover:shadow-md text-white text-xs sm:text-sm font-bold uppercase tracking-wide tabular-nums whitespace-nowrap cursor-pointer"
          >
            Add to Bag · {formatKES(totalPrice)}
          </button>
        </div>
      </div>
    </div>
  );
}
