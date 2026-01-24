I will fix the budget details view to correctly display the unit price and total value that are currently showing as "A consultar".

### 1. Analysis of the Problem
- **Symptom**: The fields for "Valor Unitário" (unit price) and "Valor Total" (total value) in `OrcamentoDetalhes.tsx` are displaying "A consultar", even though the correct values ("R$ 10,16" and "R$ 2.031,00") are visible in the edit form (`OrcamentoForm.tsx`).
- **Cause**: The data is being saved into the `info` JSON column in the database, but `OrcamentoDetalhes.tsx` is failing to extract it correctly. This could be due to:
    -   The `info` column structure in the database not matching what the parsing logic expects.
    -   The parsing logic failing silently and falling back to 0 or null.
    -   The `pricing` object inside the JSON being missing or having a different structure than `venda_unit` and `valor_venda`.
- **Observation**: The `salvarInformacoesProdutos` function in `OrcamentoForm.tsx` saves `venda_unit` and `valor_venda` inside the `info` column as a JSON string.

### 2. Strategy
- **Verify Data Structure**: I will add extensive logging in `OrcamentoDetalhes.tsx` to inspect the raw `produto.info` content coming from the database. This is crucial to understand *why* the current parsing logic is failing.
- **Robust Parsing**: I will rewrite the parsing logic in `OrcamentoDetalhes.tsx` to be extremely defensive and try multiple paths to find the data.
    -   Path 1: `JSON.parse(info).pricing.venda_unit` (Current expected path)
    -   Path 2: `JSON.parse(info).venda_unit` (Direct property, just in case)
    -   Path 3: Fallback to calculating `valor_qtd / quantity` if the JSON is unparseable but legacy columns exist.
- **Fallback Mechanism**: If the JSON data is truly missing (e.g., for old records), I will implement a fallback that uses the `valor_qtd01`, `valor_qtd02`, etc., columns directly. I will ensure these columns are actually being populated in `OrcamentoForm.tsx` during save (which they seem to be: `valor_qtd01: valorQtd01`).

### 3. Implementation Steps
1.  **Modify `OrcamentoDetalhes.tsx`**:
    -   Add `console.log` to print the raw `produto` object and specifically `produto.info`.
    -   Update the `getValorUnit` and `getValorTotal` helper functions to handle potential parsing errors more gracefully and check for alternative JSON structures.
    -   Ensure that if `valUnit` is found but is `0` or `null`, it doesn't default to "A consultar" if there's a valid legacy value available.

2.  **Verify Fix**:
    -   After applying the fix, the "A consultar" text should be replaced by the correct currency values.

### 4. Code References
-   [OrcamentoDetalhes.tsx](file:///c%3A/Users/eduardosouza/Desktop/Cristal%20Brindes/Natureza%20Brindes/Vers%C3%B5es%20Atuais%20em%20Produ%C3%A7%C3%A3o/NB%20Admin/src/pages/OrcamentoDetalhes.tsx): The file needing the fix.
-   [OrcamentoForm.tsx](file:///c%3A/Users/eduardosouza/Desktop/Cristal%20Brindes/Natureza%20Brindes/Vers%C3%B5es%20Atuais%20em%20Produ%C3%A7%C3%A3o/NB%20Admin/src/pages/OrcamentoForm.tsx): The reference for how data is saved.