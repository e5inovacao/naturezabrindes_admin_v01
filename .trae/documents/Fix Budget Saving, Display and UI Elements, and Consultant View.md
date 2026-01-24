I will implement the requested fixes for the budget details and form.

### 1. Fix 'Custo Unit' Saving in `OrcamentoForm.tsx`
- The `custoUnit1`, `custoUnit2`, `custoUnit3` fields are being used in the state but not being saved to the JSON `info` object in `salvarInformacoesProdutos`.
- I will add `custoUnit1`, `custoUnit2`, `custoUnit3` to the `pricing` object inside the `info` JSON payload in `salvarInformacoesProdutos`.
- I will also ensure these fields are correctly populated when loading the product data.

### 2. Fix 'Valor Unitário' and 'Valor Total' in `OrcamentoDetalhes.tsx`
- Currently, the table in `OrcamentoDetalhes.tsx` calculates values on the fly or shows "A consultar".
- I will update the logic to prioritize displaying the saved values (`valor_qtd01`, `valor_qtd02`, `valor_qtd03`) which represent the "Valor Total" for that quantity.
- For "Valor Unitário", I will calculate it by dividing the total value by the quantity (`valor_qtd0X / products_quantidade_0X`), ensuring it matches the "Venda Unit." seen in the previous screen.

### 3. Update Consultant Display in `OrcamentoDetalhes.tsx`
- The current implementation uses a `<select>` element for the representative.
- I will replace this `<select>` with a read-only text display showing the consultant's name and email, as requested. The edit functionality should be restricted to the edit page, not the view/print page.

### 4. Verification
- I will verify that `Custo Unit` values are persisted after saving.
- I will verify that `Valor Unitário` and `Valor Total` are displayed correctly in the details view.
- I will verify that the representative section is now static text.