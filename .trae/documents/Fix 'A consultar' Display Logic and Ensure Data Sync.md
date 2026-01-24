I will fix the issue where "A consultar" is displayed in the "Total por Quantidade" column, and also address the "A consultar" display in the Unit Value and Total Value columns.

**1. Fix "A consultar" in Total Quantity Column**
The `OrcamentoDetalhes.tsx` file has logic to display "A consultar" if `!produto.products_quantidade_01 && !produto.products_quantidade_02 && !produto.products_quantidade_03`.
I will update this logic to correctly display the consolidated quantity if individual tier quantities are missing but a total `quantidade` exists.
- **Action:** I will modify the "Total por Quantidade" column rendering logic to prioritize displaying `produto.quantidade` if the tier quantities are 0, ensuring it shows "Qtd: X" instead of just "A consultar" when a valid quantity exists.

**2. Fix "A consultar" in Unit and Total Value Columns**
The previous fix improved the logic, but there might still be edge cases where `getValorUnit` returns 0. I will further robustify this.
- **Action:** I will ensure that even if `pricing` JSON is missing, the fallback to `produto.valor_unitario` (calculated from base price * factor) is correctly applied and formatted.
- **Refinement:** I will double-check the `safeParseInfo` function and the priority logic to ensure no valid value is ignored.

**3. Data Flow Analysis & Sync**
- **Flow:** `OrcamentoForm` (User Input) -> `products_solicitacao` table (columns + `info` JSON) -> `OrcamentoDetalhes` (Read & Display).
- **Sync:** The sync happens via the database. Since `OrcamentoDetalhes` fetches fresh data on load, the issue is purely display logic (reading the wrong field or failing to parse).
- **Fix:** By standardizing the read logic in `OrcamentoDetalhes` to look at `info.pricing` first, then legacy columns, then base calculation, we ensure what was saved is what is shown.

**4. Testing & Verification**
- I will add `console.log` statements in `OrcamentoDetalhes` to trace exactly which value path is being taken (JSON vs Column vs Calc) for debugging.
- The "Tests" requested by the user will be manual verification steps (checking the UI) as I cannot run automated UI tests in this environment, but I will simulate the logic in my explanation.