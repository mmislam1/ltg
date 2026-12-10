"use client";

import { memo, useMemo } from "react";
import type { ReactNode } from "react";
import { Minus, Plus } from "lucide-react";
import { NUTRITION_COLORS } from "../nutritionColors";
import type { Food } from "../store/features/foodSlice";
import {
  countedCalories,
  MACRO_CALORIES_PER_GRAM,
  macroCarbGrams,
  NUTRIENT_UNITS,
  quantityStep,
  scaleNutrient,
} from "../store/nutritionUnits";

interface FoodItemRowProps {
  food: Food;
  selected: boolean;
  quantity: number;
  onToggle?: (food: Food, quantity: number) => void;
  onQuantityValueChange: (foodId: string, quantity: number, selected: boolean) => void;
  renderActions?: (food: Food) => ReactNode;
}

const validQuantity = (value: number, fallback: number) =>
  Number.isFinite(value) && value > 0 ? Math.round(value * 1000) / 1000 : fallback;

const FoodItemRow = memo(function FoodItemRow({
  food,
  selected,
  quantity,
  onToggle,
  onQuantityValueChange,
  renderActions,
}: FoodItemRowProps) {
  const step = quantityStep(food.unit);
  const totalCalories = useMemo(
    () => scaleNutrient(food, countedCalories(food.nutrition), quantity),
    [food, quantity],
  );
  const macroCalories = useMemo(
    () => [
      {
        label: "Protein",
        calories: scaleNutrient(food, food.nutrition.protein, quantity) * MACRO_CALORIES_PER_GRAM.protein,
        color: NUTRITION_COLORS.protein,
      },
      {
        label: "Net carbs",
        calories: scaleNutrient(food, macroCarbGrams(food.nutrition), quantity) * MACRO_CALORIES_PER_GRAM.carbs,
        color: NUTRITION_COLORS.carbs,
      },
      {
        label: "Fat",
        calories: scaleNutrient(food, food.nutrition.fats, quantity) * MACRO_CALORIES_PER_GRAM.fats,
        color: NUTRITION_COLORS.fat,
      },
    ],
    [food, quantity],
  );

  const updateQuantity = (value: number) => {
    onQuantityValueChange(food.id, validQuantity(value, quantity), selected);
  };

  return (
    <article
      className={`rounded-xl border px-3 py-3 shadow-sm transition-colors sm:px-4 ${selected ? "border-brand bg-brand-soft/60" : "border-line bg-surface hover:border-brand/50 hover:bg-brand-soft/20"}`}
    >
      <div className={`relative ${onToggle ? "pr-14" : ""}`}>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-ink">{food.name}</h3>

          <div className="mt-2 flex min-w-0 items-center justify-between gap-2">
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:bg-brand-soft"
                onClick={() => updateQuantity(Math.max(1, quantity - step))}
                aria-label={`Decrease ${food.name} portion`}
              >
                <Minus size={13} />
              </button>
              <label className="relative flex items-center">
                <span className="sr-only">{food.name} portion in {food.unit}</span>
                <input
                  type="number"
                  min="0.001"
                  step="any"
                  inputMode="decimal"
                  value={quantity}
                  onChange={(event) => updateQuantity(Number(event.target.value))}
                  className="h-7 w-20 rounded-md border border-line bg-surface px-1.5 pr-7 text-center text-xs text-ink tabular-nums outline-none focus:border-brand"
                  aria-label={`${food.name} portion`}
                />
                <span className="pointer-events-none absolute right-1.5 text-[10px] font-bold text-muted">
                  {food.unit}
                </span>
              </label>
              <button
                type="button"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:bg-brand-soft"
                onClick={() => updateQuantity(quantity + step)}
                aria-label={`Increase ${food.name} portion`}
              >
                <Plus size={13} />
              </button>
            </div>

            <span className="truncate text-right text-base font-bold text-ink tabular-nums">
              {totalCalories.toFixed(1)} {NUTRIENT_UNITS.calories}
            </span>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2 border-t border-line/70 pt-2 text-xs tabular-nums">
            {macroCalories.map((macro) => (
              <div key={macro.label} className="min-w-0 border-l-2 pl-2" style={{ borderColor: macro.color }}>
                <div className="truncate font-semibold" style={{ color: macro.color }}>
                  {macro.label}
                </div>
                <div className="truncate font-bold text-ink">
                  {macro.calories.toFixed(1)} {NUTRIENT_UNITS.calories}
                </div>
              </div>
            ))}
          </div>
        </div>

        {onToggle && (
          <button
            type="button"
            onClick={() => onToggle(food, quantity)}
            className={`btn btn-icon absolute right-0 top-1/2 -translate-y-1/2 ${selected ? "btn-danger" : "btn-primary"}`}
            aria-label={selected ? `Remove ${food.name}` : `Add ${food.name}`}
            aria-pressed={selected}
          >
            <Plus
              size={21}
              className={`transition-transform ${selected ? "rotate-45" : ""}`}
            />
          </button>
        )}
      </div>

      {renderActions?.(food)}
    </article>
  );
});

export default FoodItemRow;
