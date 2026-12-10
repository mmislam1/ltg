"use client";

import { SearchIcon } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { ListItems } from "../store/features/activitySlice";
import type { Food } from "../store/features/foodSlice";
import FoodItemRow from "./foodItemRow";

const FOOD_PAGE_SIZE = 30;

interface FoodSelectorProps {
  foods: Food[];
  selectedItems?: ListItems[];
  onToggle?: (food: Food, quantity: number) => void;
  onQuantityChange?: (foodId: string, quantity: number) => void;
  className?: string;
  maxHeight?: string;
  showSearch?: boolean;
  loading?: boolean;
  fillAvailableHeight?: boolean;
  resetKey?: string | number;
  renderActions?: (food: Food) => ReactNode;
}

export default function FoodSelector({
  foods,
  selectedItems = [],
  onToggle,
  onQuantityChange,
  className = "",
  maxHeight,
  showSearch = true,
  loading = false,
  fillAvailableHeight = false,
  resetKey,
  renderActions,
}: FoodSelectorProps) {
  const [query, setQuery] = useState("");
  const [draftQuantities, setDraftQuantities] = useState<Record<string, number>>({});
  const [pagination, setPagination] = useState({ version: "", count: FOOD_PAGE_SIZE });
  const searchId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const loadMoreRef = useRef<HTMLButtonElement>(null);

  const waitingForFoods = loading && foods.length === 0;
  const listVersion = JSON.stringify([query, resetKey, foods.length]);
  const visibleCount = pagination.version === listVersion ? pagination.count : FOOD_PAGE_SIZE;
  const selectedById = useMemo(
    () => new Map(
      selectedItems
        .filter((item): item is ListItems & { foodItem: Food } => Boolean(item.foodItem))
        .map((item) => [item.foodItem.id, item]),
    ),
    [selectedItems],
  );

  const filteredFoods = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return foods;
    return foods.filter((food) => food.name.toLowerCase().includes(normalizedQuery));
  }, [foods, query]);

  const visibleFoods = useMemo(
    () => filteredFoods.slice(0, visibleCount),
    [filteredFoods, visibleCount],
  );
  const hasMore = visibleFoods.length < filteredFoods.length;

  useEffect(() => {
    listRef.current?.scrollTo({ top: 0 });
  }, [listVersion]);

  const loadNextPage = useCallback(() => {
    setPagination((current) => {
      const currentCount = current.version === listVersion ? current.count : FOOD_PAGE_SIZE;
      return {
        version: listVersion,
        count: Math.min(currentCount + FOOD_PAGE_SIZE, filteredFoods.length),
      };
    });
  }, [filteredFoods.length, listVersion]);

  useEffect(() => {
    const root = listRef.current;
    const sentinel = loadMoreRef.current;
    if (!hasMore || waitingForFoods || !root || !sentinel || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) loadNextPage();
      },
      { root, rootMargin: "220px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loadNextPage, waitingForFoods]);

  const updateQuantity = useCallback((foodId: string, quantity: number, selected: boolean) => {
    setDraftQuantities((current) =>
      current[foodId] === quantity ? current : { ...current, [foodId]: quantity },
    );
    if (selected) onQuantityChange?.(foodId, quantity);
  }, [onQuantityChange]);

  const sectionClassName = [
    "w-full",
    fillAvailableHeight ? "flex min-h-0 flex-1 flex-col" : "",
    className,
  ].filter(Boolean).join(" ");
  const listClassName = [
    "flex flex-col gap-2 overflow-y-auto overscroll-contain rounded-xl border border-line/70 bg-canvas p-2 sm:p-3",
    fillAvailableHeight ? "min-h-0 flex-1" : "",
  ].filter(Boolean).join(" ");

  return (
    <section className={sectionClassName} aria-label="Food selector">
      {showSearch && (
        <div className="relative mb-3 w-full shrink-0">
          <label className="sr-only" htmlFor={searchId}>Search foods</label>
          <SearchIcon
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            size={19}
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            className="form-control rounded-full pl-11"
            placeholder="Search foods"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      )}

      <div
        ref={listRef}
        aria-busy={waitingForFoods || undefined}
        className={listClassName}
        style={maxHeight ? { maxHeight } : undefined}
      >
        {waitingForFoods ? (
          <div className="grid gap-2" role="status">
            <span className="sr-only">Loading food list</span>
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={`food-skeleton-${index}`}
                aria-hidden="true"
                className="rounded-xl border border-line bg-surface p-3 sm:p-4"
              >
                <div className="h-4 w-2/5 animate-pulse rounded bg-line/70 motion-reduce:animate-none" />
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="h-7 w-36 max-w-[55%] animate-pulse rounded-md bg-canvas motion-reduce:animate-none" />
                  <div className="h-5 w-20 animate-pulse rounded bg-line/70 motion-reduce:animate-none" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line/70 pt-3">
                  <div className="h-8 animate-pulse rounded bg-canvas motion-reduce:animate-none" />
                  <div className="h-8 animate-pulse rounded bg-canvas motion-reduce:animate-none" />
                  <div className="h-8 animate-pulse rounded bg-canvas motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          visibleFoods.map((food) => {
            const selectedItem = selectedById.get(food.id);
            const quantity = selectedItem?.quantity ?? draftQuantities[food.id] ?? food.nutritionPer;

            return (
              <FoodItemRow
                key={food.id}
                food={food}
                selected={Boolean(selectedItem)}
                quantity={quantity}
                onToggle={onToggle}
                onQuantityValueChange={updateQuantity}
                renderActions={renderActions}
              />
            );
          })
        )}

        {!waitingForFoods && filteredFoods.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-muted">No foods found.</p>
        )}

        {!waitingForFoods && hasMore && (
          <button
            ref={loadMoreRef}
            type="button"
            onClick={loadNextPage}
            className="btn btn-ghost btn-sm w-full shrink-0"
            aria-label={`Load more foods. Showing ${visibleFoods.length} of ${filteredFoods.length}.`}
          >
            Load more foods <span className="text-muted">({visibleFoods.length} of {filteredFoods.length})</span>
          </button>
        )}
      </div>
    </section>
  );
}
