I will implement the requested changes to ensure budget number consistency, enforce read-only mode, and verify data synchronization.

**1. Fix Budget Number Discrepancy**
I will update `src/pages/Orcamentos.tsx` (List View) to use the same budget number formatting logic as `src/pages/OrcamentoDetalhes.tsx`. Instead of displaying the raw ID (`#281`), it will prefer the formatted number (`numero_orcamento` or `numero_solicitacao`, e.g., "0727") to match the details view.

**2. Enforce Read-Only Mode**
I will modify `src/pages/OrcamentoForm.tsx` to strictly disable all interactive elements when `isViewOnly` is true. This includes:
- Product search and addition inputs.
- Client search and selection inputs.
- All pricing and quantity inputs in the product table.
- Factor and customization inputs.
- Action buttons (Save, Add Product, Remove Item).
I will ensure `isViewOnly` is correctly triggered immediately after budget generation and when loading a generated budget.

**3. Data Synchronization (Storage -> Display)**
I have verified that the `info` JSON persistence logic correctly maps the calculated "Sale Unit Price" (`venda_unit`) from the Form to the "Valor Unitário" display in the Details view. I will ensure `OrcamentoDetalhes.tsx` continues to prioritize these JSON values to guarantee that what is seen in the Form is exactly what is presented to the client, fulfilling the "real-time" reflection requirement via the save operation.