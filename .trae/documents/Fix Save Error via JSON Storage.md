I will fix the "column not found" error by storing the detailed pricing information in the existing `info` column as a JSON string, instead of relying on new database columns that failed to apply.

### 1. Update `OrcamentoForm.tsx`
- Modify `salvarInformacoesProdutos` to:
    - Collect all pricing fields (`frete_forn_*`, `frete_cliente_*`, `person_*`, `layout_*`, `custo_unit_*`, `venda_unit_*`, `valor_venda_*`) into a JSON object.
    - Save this JSON object into the `info` column.
    - Remove the direct references to the non-existent columns to prevent the `PGRST204` error.
- Modify the data loading logic to:
    - Parse the `info` column when loading products.
    - If it contains the pricing JSON, populate the corresponding frontend fields (`freteFornecedor1`, etc.) so the UI reflects the saved data.

### 2. Update `Orcamentos.tsx`
- Update `handleDuplicate` to ensure it simply copies the `info` column (which now contains the pricing data) and does not try to access the non-existent columns.

### 3. Verification
- Verify that saving no longer crashes.
- Verify that "Gerar Orçamento" works.
- Verify that reloading the page restores all pricing values correctly.

This approach ensures full data persistence and resolves the critical error without requiring manual database schema changes from the user.