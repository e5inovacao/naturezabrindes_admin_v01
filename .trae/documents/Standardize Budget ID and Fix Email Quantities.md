I will implement the following changes to ensure budget number consistency, data persistence, and correct email rendering.

**1. Standardize Budget Number Display (#284)**
I will modify `Orcamentos.tsx` (List) and `OrcamentoDetalhes.tsx` (Details) to prioritize the simple integer ID (e.g., "#284") over the long formatted string ("SOL-..."), matching the `h1` format requested by the user.
- **File:** `src/pages/Orcamentos.tsx` - Update the list display logic to show `#${solicitacao.solicitacao_id}` instead of parsing `numero_orcamento`.
- **File:** `src/pages/OrcamentoDetalhes.tsx` - Update the header "Orçamento: ..." to use `#${orcamento.solicitacao_id}`.

**2. Data Persistence for Details View**
The user wants the values seen in the form (Subtotal/Total) to be saved and displayed in the details view. I have confirmed that the `info` JSON column is the correct place for this. I will ensure `OrcamentoDetalhes.tsx` correctly reads these values.
- **Action:** I will refine the `safeParseInfo` logic in `OrcamentoDetalhes.tsx` to ensure it correctly extracts `valor_qtd01`, `valor_qtd02`, `valor_qtd03` (Subtotals) if they are saved in the JSON, or fallback to calculating them from `pricing` data if available. The current logic already attempts this, but I will double-check the property names match what `OrcamentoForm` saves.
- **Clarification:** The user asked for a "dedicated column". Since `info` is already acting as this dedicated storage for complex data, I will strictly enforce its usage.

**3. Fix Email Template Quantities**
I will update `src/utils/emailTemplate.ts` to iterate through all quantity tiers (01, 02, 03) for each product, ensuring every valid quantity is displayed as a separate line item or clearly listed in the table.
- **Current State:** The template has logic for `products_quantidade_01`, etc., but it might be conditionally hiding them or formatting them incorrectly.
- **Fix:** I will ensure the template explicitly checks `product.products_quantidade_01 > 0` and renders a row, then checks `02`, then `03`, ensuring all are visible. I will also verify the "Total" calculation in the email matches the sum of these rows.