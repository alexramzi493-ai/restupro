'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import {
  buildBookingHandoff,
  INITIAL_ORDER_STATE,
  orderReducer,
  resolveOrderLines,
  selectItemCount,
  selectItemQuantity,
  selectTotalPaise,
  type OrderState,
} from '@/stores/orderReducer';
import type {
  BookingHandoffPayload,
  OrderItemRef,
  ResolvedOrderLine,
} from '@/types/restaurant';

const STORAGE_KEY = 'the-wok:pre-order:v1';

export interface OrderActions {
  addDish: (dishId: string, quantity?: number) => void;
  addCombo: (comboId: string, quantity?: number) => void;
  incrementItem: (kind: 'dish' | 'combo', id: string) => void;
  decrementItem: (kind: 'dish' | 'combo', id: string) => void;
  removeItem: (kind: 'dish' | 'combo', id: string) => void;
  clearOrder: () => void;
  handoffToBooking: (bookingSectionId?: string) => BookingHandoffPayload;
}

export interface OrderSnapshot {
  state: OrderState;
  lines: ResolvedOrderLine[];
  itemCount: number;
  totalPaise: number;
  bookingHandoff: BookingHandoffPayload;
  getQuantity: (kind: 'dish' | 'combo', id: string) => number;
}

const OrderStateContext = createContext<OrderSnapshot | null>(null);
const OrderActionsContext = createContext<OrderActions | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, INITIAL_ORDER_STATE);

  // Hydrate persisted pre-order safely on client mount (post-hydration to avoid SSR mismatch).
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        dispatch({
          type: 'HYDRATE_ORDER',
          items: parsed as OrderItemRef[],
        });
      }
    } catch {
      // Ignore storage access or malformed JSON errors gracefully.
    }
  }, []);

  // Persist order entries whenever order state changes.
  useEffect(() => {
    try {
      const serialized = state.orderKeys
        .map((key) => state.items[key])
        .filter((entry): entry is OrderItemRef => Boolean(entry));
      if (serialized.length === 0) {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
      }
    } catch {
      // Ignore storage quota / private-mode errors gracefully.
    }
  }, [state]);

  const snapshot = useMemo<OrderSnapshot>(() => {
    const lines = resolveOrderLines(state);
    const itemCount = selectItemCount(state);
    const totalPaise = selectTotalPaise(state);
    const bookingHandoff = buildBookingHandoff(state);

    return {
      state,
      lines,
      itemCount,
      totalPaise,
      bookingHandoff,
      getQuantity: (kind, id) => selectItemQuantity(state, kind, id),
    };
  }, [state]);

  // Ref keeps handoffToBooking identity stable so components consuming only actions don't re-render.
  const handoffRef = React.useRef<BookingHandoffPayload>(snapshot.bookingHandoff);
  useEffect(() => {
    handoffRef.current = snapshot.bookingHandoff;
  }, [snapshot.bookingHandoff]);

  const addDish = useCallback((dishId: string, quantity = 1) => {
    dispatch({ type: 'ADD_ITEM', kind: 'dish', id: dishId, delta: quantity });
  }, []);

  const addCombo = useCallback((comboId: string, quantity = 1) => {
    dispatch({ type: 'ADD_ITEM', kind: 'combo', id: comboId, delta: quantity });
  }, []);

  const incrementItem = useCallback((kind: 'dish' | 'combo', id: string) => {
    dispatch({ type: 'INCREMENT_ITEM', kind, id });
  }, []);

  const decrementItem = useCallback((kind: 'dish' | 'combo', id: string) => {
    dispatch({ type: 'DECREMENT_ITEM', kind, id });
  }, []);

  const removeItem = useCallback((kind: 'dish' | 'combo', id: string) => {
    dispatch({ type: 'REMOVE_ITEM', kind, id });
  }, []);

  const clearOrder = useCallback(() => {
    dispatch({ type: 'CLEAR_ORDER' });
  }, []);

  const handoffToBooking = useCallback((bookingSectionId = 'booking') => {
    if (typeof document !== 'undefined') {
      const target = document.getElementById(bookingSectionId);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return handoffRef.current;
  }, []);

  const actions = useMemo<OrderActions>(
    () => ({
      addDish,
      addCombo,
      incrementItem,
      decrementItem,
      removeItem,
      clearOrder,
      handoffToBooking,
    }),
    [
      addDish,
      addCombo,
      incrementItem,
      decrementItem,
      removeItem,
      clearOrder,
      handoffToBooking,
    ],
  );

  return (
    <OrderActionsContext.Provider value={actions}>
      <OrderStateContext.Provider value={snapshot}>
        {children}
      </OrderStateContext.Provider>
    </OrderActionsContext.Provider>
  );
}

/** Consumes reactive order state (lines, totals, booking handoff). */
export function useOrderState(): OrderSnapshot {
  const ctx = useContext(OrderStateContext);
  if (!ctx) {
    throw new Error('useOrderState must be used within an <OrderProvider>');
  }
  return ctx;
}

/** Consumes stable order action dispatchers without subscribing to state re-renders. */
export function useOrderActions(): OrderActions {
  const ctx = useContext(OrderActionsContext);
  if (!ctx) {
    throw new Error('useOrderActions must be used within an <OrderProvider>');
  }
  return ctx;
}
