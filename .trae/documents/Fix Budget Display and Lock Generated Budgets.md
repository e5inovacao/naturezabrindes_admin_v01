I will fix the display of "Valor Unitário" and "Valor Total" in the budget details page and ensure that the budget cannot be edited after generation.

### 1. Fix "Valor Unitário" and "Valor Total" Display in `OrcamentoDetalhes.tsx`
- **Issue**: The fields `valor_qtd0X` are being used, but they might be 0 or null if not correctly saved/retrieved, leading to "A consultar".
- **Solution**:
    - Update `OrcamentoDetalhes.tsx` to use the values from the `info` JSON object (where we recently saved the detailed pricing) if the direct columns are empty.
    - Specifically, use `info.pricing.venda_unit` for "Valor Unitário" (replacing the calculated value) and `info.pricing.valor_venda` for "Valor Total".
    - Ensure the fallback logic still works but prioritizes the saved data.

### 2. Lock Budget After Generation
- **Issue**: The user requested that after generation, fields should be blocked.
- **Solution**:
    - In `OrcamentoForm.tsx`, check the status of the budget (e.g., if it is "Orçamento Gerado" or similar final status).
    - If the status indicates the budget is finalized, disable all input fields and buttons (Save, Add Product, etc.) or render a read-only view.
    - *Correction*: The user mentioned "depois que o orçamento for gerado". This usually means once the `status` changes to something like 'Orçamento Gerado'. I will check the `status` field.
    - I will add a `readOnly` prop or logic to disable inputs in `OrcamentoForm.tsx` when `status === 'Orçamento Gerado'`.

### 3. Verification
- Verify "Valor Unitário" and "Valor Total" appear correctly in the details view.
- Verify that opening a "Gerado" budget in the edit form shows fields as disabled/read-only.