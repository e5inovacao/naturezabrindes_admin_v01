Based on the diagnosis, the issue seems to be related to how the pricing information is stored and retrieved. The plan is to implement a robust solution that handles both JSON parsing and fallback mechanisms.

### Phase 1: Robust Parsing & Fallback (Frontend - `OrcamentoDetalhes.tsx`)
1.  **Create `safeParseInfo` Utility**:
    -   Implement a recursive JSON parser that can handle "double stringified" JSON (e.g., `"{ \"key\": ... }"`) and return a clean object.
    -   This will be implemented directly in `OrcamentoDetalhes.tsx` (or a utility file if preferred) to ensure any data format from the DB is readable.

2.  **Refactor Display Logic**:
    -   Update `OrcamentoDetalhes.tsx` to use `safeParseInfo`.
    -   Implement a strict priority waterfall for fetching values:
        1.  **Priority 1 (Pricing JSON)**: Check `infoData?.pricing?.venda_unit[index]` and `infoData?.pricing?.valor_venda[index]`.
        2.  **Priority 2 (Legacy Columns)**: If JSON fails, use `produto.valor_qtd01` directly. For unit price, calculate `valor_qtd01 / quantidade`.
        3.  **Priority 3 (Base Price)**: As a final fallback, use `produto.valor_unitario` (base price).
    -   Ensure 0 values are handled gracefully (e.g., showing "A consultar" only if truly 0/null).

### Phase 2: Verify & Fix Data Saving (`OrcamentoForm.tsx`)
1.  **Sanitize Data on Save**:
    -   Review `salvarInformacoesProdutos` in `OrcamentoForm.tsx`.
    -   Ensure `valor_qtd0X` columns are being saved as valid numbers (not strings or NaNs).
    -   Ensure the `info` JSON is constructed cleanly without unnecessary stringifying before save.

### Phase 3: Validation
1.  **Verification**:
    -   The user will check if the "A consultar" message is replaced by correct values.
    -   We will check console logs for the "Info parseado" messages to confirm the data path.

I will start by implementing the robust parsing and display logic in `OrcamentoDetalhes.tsx` as this is the most likely point of failure given the "A consultar" symptom.