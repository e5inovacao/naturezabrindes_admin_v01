I have identified the issues and have a clear plan to fix both the factor update logic and the display of values in the details page.

### 1. Fix Factor Selection Logic in `OrcamentoForm.tsx`
- **Issue**: When the user selects a "Factor Table" (`tabelaFator1`, `tabelaFator2`, `tabelaFator3`), the `fator` value is updated in the state, BUT the dependent calculations (price * factor) are not automatically re-triggered because they are calculated dynamically during render or in a separate effect that might not be catching this specific state change immediately for the display fields.
- **Solution**: I will update the `onChange` handlers for the factor dropdowns to explicitly recalculate the dependent values (like `valor_total` or forcing a re-render of the derived fields) or ensure the state update is comprehensive. Specifically, I noticed in the search results that `fator1` is updated, but I need to ensure that this update propagates to the displayed "Venda Unit." and "Valor de Venda" which are derived values.

### 2. Fix Display in `OrcamentoDetalhes.tsx`
- **Issue**: The values are still showing "A consultar".
- **Root Cause**: The data saving logic in `OrcamentoForm.tsx` (specifically `salvarInformacoesProdutos`) constructs the `venda_unit` and `valor_venda` arrays. However, if the user hasn't *explicitly* saved the budget after the latest changes, or if the calculation logic in `salvarInformacoesProdutos` uses a value that is momentarily 0 or undefined during the save process, zeros are saved.
- **Solution**:
    -   I will add a safety check in `OrcamentoDetalhes.tsx` to fallback to `valor_total / quantidade` if the JSON `venda_unit` is 0.
    -   Crucially, I will ensure `OrcamentoForm.tsx` calculates the final values *correctly* before saving to the `info` JSON. The current logic might be saving the "initial" state of the row instead of the calculated result after factors are applied.

### Execution Steps
1.  **Modify `OrcamentoForm.tsx`**: Update the `onChange` for `tabelaFator` inputs to trigger a recalculation of the final price so the user sees the change immediately and it gets ready for saving.
2.  **Modify `OrcamentoDetalhes.tsx`**: Enhance the `getValorUnit` and `getValorTotal` functions to handle cases where the saved JSON might have `0` but the legacy columns have data, or vice-versa, ensuring we always show *something* if data exists.

I will proceed with these edits.