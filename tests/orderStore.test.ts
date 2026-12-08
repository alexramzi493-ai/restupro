import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingHandoff,
  INITIAL_ORDER_STATE,
  orderReducer,
  resolveOrderLines,
  selectItemCount,
  selectItemQuantity,
  selectTotalPaise,
} from '../stores/orderReducer';

test('orderReducer computes canonical totals from DISH_BY_ID and COMBO_BY_ID without storing redundant totals', () => {
  // 2x Truffle Xiao Long Bao (₹595 each = 119000) + 1x Red Oil Wontons (₹475 = 47500) + 1x Dim Sum Party Box (₹1,690 = 169000)
  let state = orderReducer(INITIAL_ORDER_STATE, {
    type: 'ADD_ITEM',
    kind: 'dish',
    id: 'truffle-xiao-long-bao',
    delta: 2,
  });
  state = orderReducer(state, {
    type: 'ADD_ITEM',
    kind: 'dish',
    id: 'red-oil-wontons',
  });
  state = orderReducer(state, {
    type: 'ADD_ITEM',
    kind: 'combo',
    id: 'combo-dim-sum-party-box',
  });

  assert.equal(selectItemCount(state), 4);
  assert.equal(selectItemQuantity(state, 'dish', 'truffle-xiao-long-bao'), 2);
  assert.equal(selectTotalPaise(state), 119000 + 47500 + 169000);

  const lines = resolveOrderLines(state);
  assert.equal(lines.length, 3);
  assert.equal(lines[0].slotIndex, 0);
  assert.equal(lines[1].slotIndex, 1);
  assert.equal(lines[2].slotIndex, null); // Combos do not occupy table dish slots
});

test('quantities never go negative and invalid identifiers are rejected safely', () => {
  // Unknown dish / combo IDs leave state unchanged
  let state = orderReducer(INITIAL_ORDER_STATE, {
    type: 'ADD_ITEM',
    kind: 'dish',
    id: 'non-existent-dish',
  });
  state = orderReducer(state, {
    type: 'ADD_ITEM',
    kind: 'combo',
    id: 'fake-combo',
  });
  assert.equal(selectItemCount(state), 0);

  // Zero / negative / NaN deltas are ignored
  state = orderReducer(state, {
    type: 'ADD_ITEM',
    kind: 'dish',
    id: 'kung-pao-prawns',
    delta: -3,
  });
  state = orderReducer(state, {
    type: 'ADD_ITEM',
    kind: 'dish',
    id: 'kung-pao-prawns',
    delta: Number.NaN,
  });
  assert.equal(selectItemCount(state), 0);

  // Decrementing down to 0 removes the item cleanly and never turns negative
  state = orderReducer(state, {
    type: 'ADD_ITEM',
    kind: 'dish',
    id: 'kung-pao-prawns',
  });
  state = orderReducer(state, {
    type: 'DECREMENT_ITEM',
    kind: 'dish',
    id: 'kung-pao-prawns',
  });
  state = orderReducer(state, {
    type: 'DECREMENT_ITEM',
    kind: 'dish',
    id: 'kung-pao-prawns',
  });
  assert.equal(selectItemQuantity(state, 'dish', 'kung-pao-prawns'), 0);
  assert.equal(selectItemCount(state), 0);
  assert.equal(selectTotalPaise(state), 0);
});

test('buildBookingHandoff produces exact pre-order summary and clears cleanly', () => {
  let state = orderReducer(INITIAL_ORDER_STATE, {
    type: 'ADD_ITEM',
    kind: 'dish',
    id: 'red-oil-wontons',
    delta: 2,
  });
  state = orderReducer(state, {
    type: 'ADD_ITEM',
    kind: 'dish',
    id: 'kung-pao-prawns',
  });

  const handoff = buildBookingHandoff(state);
  assert.equal(handoff.itemCount, 3);
  assert.equal(handoff.totalPaise, 47500 * 2 + 89500);
  assert.equal(handoff.formattedTotal, '₹1,845');
  assert.equal(
    handoff.summaryText,
    'Pre-order · ₹1,845 · 2 × Red Oil Wontons, Kung Pao Prawns',
  );

  const cleared = orderReducer(state, { type: 'CLEAR_ORDER' });
  const emptyHandoff = buildBookingHandoff(cleared);
  assert.equal(emptyHandoff.itemCount, 0);
  assert.equal(emptyHandoff.summaryText, '');
});
