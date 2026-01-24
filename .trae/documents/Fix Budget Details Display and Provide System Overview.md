I will fix the display of "Valor Unitário" and "Valor Total" in `OrcamentoDetalhes.tsx` and provide a detailed overview of the situation.

### Panorama of the Situation

1.  **Current State**:
    -   **Saving**: We are correctly calculating `venda_unit` (Unit Sale Price) and `valor_venda` (Total Sale Value) in `OrcamentoForm.tsx` and saving them into the `info` JSON column in the database (specifically in the `pricing` object).
    -   **Display (Details)**: In `OrcamentoDetalhes.tsx`, we have logic that *tries* to read from this JSON. However, the user is still reporting that "Valor Unitário" and "Valor Total" are showing "A consultar" or incorrect values.
    -   **Root Cause**: The issue likely lies in the fallback logic or the specific property access path in `OrcamentoDetalhes.tsx`. If the JSON parse fails or returns null/undefined for a specific index, it falls back to a calculation that might be returning 0 or "A consultar".
    -   **The Goal**: The user wants the *exact* values seen in the "Venda Unit." and "Valor de Venda" fields from the edit screen (`OrcamentoForm`) to be displayed in the final details view (`OrcamentoDetalhes`).

2.  **Strategy**:
    -   **Direct Mapping**: I will explicitly map the `pricing.venda_unit` array from the saved JSON to the "Valor Unitário" column in `OrcamentoDetalhes.tsx`.
    -   **Direct Mapping**: I will explicitly map the `pricing.valor_venda` array from the saved JSON to the "Valor Total" column in `OrcamentoDetalhes.tsx`.
    -   **Robust Fallback**: If the JSON data is missing (e.g., old records), I will use the `valor_qtd` columns (which are total values) and divide by quantity for the unit price, ensuring we never show "A consultar" if we have *any* valid total value.

### Execution Plan

1.  **Modify `OrcamentoDetalhes.tsx`**:
    -   Locate the "Valor Unitário" `<td>`.
    -   Update the rendering logic to strictly prioritize `info.pricing.venda_unit[index]`.
    -   Locate the "Valor Total" `<td>`.
    -   Update the rendering logic to strictly prioritize `info.pricing.valor_venda[index]`.
    -   Add console logs to debug what exactly is coming from the `info` JSON to ensure data is being read correctly.

2.  **Verify**:
    -   Confirm that the values now match exactly what was on the editing screen.

This approach bypasses any complex on-the-fly recalculations in the details view and simply trusts the data that was "frozen" and saved during the edit phase, which is the most reliable source of truth.