import { COMBO_BY_ID, DISH_BY_ID } from '@/data/wokData';
import { formatInrFromPaise } from '@/lib/formatters';
import type {
  BookingHandoffPayload,
  OrderItemRef,
  ResolvedOrderLine,
} from '@/types/restaurant';

export const MAX_TABLE_SLOTS = 8;

export interface OrderState {
  /** Normalized map keyed by `${kind}:${id}`. Never stores redundant derived totals. */
  items: Readonly<Record<string, OrderItemRef>>;
  /** Preserves insertion order for stable receipt listing. */
  orderKeys: readonly string[];
}

export type OrderAction =
  | { type: 'ADD_ITEM'; kind: 'dish' | 'combo'; id: string; delta?: number }
  | { type: 'INCREMENT_ITEM'; kind: 'dish' | 'combo'; id: string }
  | { type: 'DECREMENT_ITEM'; kind: 'dish' | 'combo'; id: string }
  | { type: 'REMOVE_ITEM'; kind: 'dish' | 'combo'; id: string }
  | { type: 'CLEAR_ORDER' }
  | { type: 'HYDRATE_ORDER'; items: readonly OrderItemRef[] };

export const INITIAL_ORDER_STATE: OrderState = {
  items: {},
  orderKeys: [],
};

export function makeOrderKey(kind: 'dish' | 'combo', id: string): string {
  return `${kind}:${id}`;
}

export function isValidCatalogItem(kind: 'dish' | 'combo', id: string): boolean {
  if (!id || typeof id !== 'string') return false;
  return kind === 'dish' ? Boolean(DISH_BY_ID[id]) : Boolean(COMBO_BY_ID[id]);
}

function findNextFreeTableSlot(items: Readonly<Record<string, OrderItemRef>>): number {
  const usedSlots = new Set<number>();
  for (const item of Object.values(items)) {
    if (item.kind === 'dish' && item.slotIndex !== null) {
      usedSlots.add(item.slotIndex);
    }
  }
  for (let slot = 0; slot < MAX_TABLE_SLOTS; slot++) {
    if (!usedSlots.has(slot)) {
      return slot;
    }
  }
  // If more than 8 distinct dishes are added, wrap deterministically around the table slots.
  return usedSlots.size % MAX_TABLE_SLOTS;
}

export function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { kind, id } = action;
      const rawDelta = action.delta ?? 1;
      const delta = Number.isFinite(rawDelta) ? Math.floor(rawDelta) : 0;
      if (delta <= 0 || !isValidCatalogItem(kind, id)) {
        return state;
      }

      const key = makeOrderKey(kind, id);
      const existing = state.items[key];
      if (existing) {
        return {
          ...state,
          items: {
            ...state.items,
            [key]: {
              ...existing,
              quantity: existing.quantity + delta,
            },
          },
        };
      }

      const slotIndex = kind === 'dish' ? findNextFreeTableSlot(state.items) : null;
      return {
        items: {
          ...state.items,
          [key]: {
            kind,
            id,
            quantity: delta,
            slotIndex,
          },
        },
        orderKeys: [...state.orderKeys, key],
      };
    }

    case 'INCREMENT_ITEM': {
      return orderReducer(state, {
        type: 'ADD_ITEM',
        kind: action.kind,
        id: action.id,
        delta: 1,
      });
    }

    case 'DECREMENT_ITEM': {
      const key = makeOrderKey(action.kind, action.id);
      const existing = state.items[key];
      if (!existing) {
        return state;
      }
      const nextQty = existing.quantity - 1;
      if (nextQty <= 0) {
        return orderReducer(state, {
          type: 'REMOVE_ITEM',
          kind: action.kind,
          id: action.id,
        });
      }
      return {
        ...state,
        items: {
          ...state.items,
          [key]: {
            ...existing,
            quantity: nextQty,
          },
        },
      };
    }

    case 'REMOVE_ITEM': {
      const key = makeOrderKey(action.kind, action.id);
      if (!state.items[key]) {
        return state;
      }
      const nextItems = { ...state.items };
      delete nextItems[key];
      return {
        items: nextItems,
        orderKeys: state.orderKeys.filter((k) => k !== key),
      };
    }

    case 'CLEAR_ORDER': {
      if (state.orderKeys.length === 0) {
        return state;
      }
      return INITIAL_ORDER_STATE;
    }

    case 'HYDRATE_ORDER': {
      let nextState = INITIAL_ORDER_STATE;
      for (const entry of action.items) {
        if (!entry || (entry.kind !== 'dish' && entry.kind !== 'combo')) {
          continue;
        }
        nextState = orderReducer(nextState, {
          type: 'ADD_ITEM',
          kind: entry.kind,
          id: entry.id,
          delta: entry.quantity,
        });
      }
      return nextState;
    }

    default:
      return state;
  }
}

/**
 * Resolves all order entries against canonical DISH_BY_ID / COMBO_BY_ID pricing.
 * Any unknown or stale identifier is safely skipped.
 */
export function resolveOrderLines(state: OrderState): ResolvedOrderLine[] {
  const lines: ResolvedOrderLine[] = [];

  for (const key of state.orderKeys) {
    const item = state.items[key];
    if (!item || item.quantity <= 0) continue;

    if (item.kind === 'dish') {
      const dish = DISH_BY_ID[item.id];
      if (!dish) continue;
      lines.push({
        key,
        kind: 'dish',
        id: dish.id,
        name: dish.name,
        unitPricePaise: dish.pricePaise,
        lineTotalPaise: dish.pricePaise * item.quantity,
        quantity: item.quantity,
        mediaAssetId: dish.mediaAssetId,
        slotIndex: item.slotIndex,
      });
    } else {
      const combo = COMBO_BY_ID[item.id];
      if (!combo) continue;
      lines.push({
        key,
        kind: 'combo',
        id: combo.id,
        name: combo.name,
        unitPricePaise: combo.pricePaise,
        lineTotalPaise: combo.pricePaise * item.quantity,
        quantity: item.quantity,
        mediaAssetId: combo.mediaAssetId,
        slotIndex: null,
      });
    }
  }

  return lines;
}

export function selectItemCount(state: OrderState): number {
  let count = 0;
  for (const key of state.orderKeys) {
    const item = state.items[key];
    if (item && item.quantity > 0 && isValidCatalogItem(item.kind, item.id)) {
      count += item.quantity;
    }
  }
  return count;
}

export function selectTotalPaise(state: OrderState): number {
  return resolveOrderLines(state).reduce((acc, line) => acc + line.lineTotalPaise, 0);
}

export function selectItemQuantity(
  state: OrderState,
  kind: 'dish' | 'combo',
  id: string,
): number {
  return state.items[makeOrderKey(kind, id)]?.quantity ?? 0;
}

/**
 * Builds the canonical booking pre-order handoff payload shared between
 * Hero, Set Your Own Table, Kitchen Combo Cards, and Book a Table.
 */
export function buildBookingHandoff(state: OrderState): BookingHandoffPayload {
  const lines = resolveOrderLines(state);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const totalPaise = lines.reduce((sum, line) => sum + line.lineTotalPaise, 0);
  const formattedTotal = formatInrFromPaise(totalPaise);

  if (lines.length === 0) {
    return {
      itemCount: 0,
      totalPaise: 0,
      formattedTotal,
      summaryText: '',
      lines: [],
    };
  }

  const itemDescriptions = lines.map((line) =>
    line.quantity > 1 ? `${line.quantity} × ${line.name}` : line.name,
  );
  const summaryText = `Pre-order · ${formattedTotal} · ${itemDescriptions.join(', ')}`;

  return {
    itemCount,
    totalPaise,
    formattedTotal,
    summaryText,
    lines,
  };
}
