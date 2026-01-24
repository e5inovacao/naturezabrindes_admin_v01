I will fix the image loading errors and update the `OrcamentoDetalhes.tsx` to correctly display the calculated values from the form.

**1. Fix Image Loading Errors (ERR_BLOCKED_BY_ORB / ERR_NAME_NOT_RESOLVED)**
The console logs show errors when trying to load images from `cdn.xbzbrindes.com.br` (name not resolved) and `spotgifts.com.br` (blocked by ORB/CORS).
- **Cause:**
    - `ERR_NAME_NOT_RESOLVED`: The domain `cdn.xbzbrindes.com.br` might be incorrect or down. I will check if there's a typo in the domain (likely `imgs.xbzbrindes.com.br` or similar) or add a fallback.
    - `ERR_BLOCKED_BY_ORB` (Opaque Response Blocking): This is a security feature blocking cross-origin requests that return opaque responses (like images without proper CORS headers) when used in a context that expects a readable response (like fetch/XHR). However, `<img>` tags are usually exempt unless they are being intercepted or manipulated.
- **Solution:**
    - I will implement a robust `onError` handler for the `<img>` tags in `OrcamentoDetalhes.tsx` (and `OrcamentoForm.tsx`) that automatically falls back to a placeholder image when loading fails.
    - I will add a "referrerPolicy" attribute of `no-referrer` to the image tags, which can sometimes help with strict hotlinking protection.
    - I will ensure the image URLs are using `https`.

**2. Display Calculated Values in Details View**
The user wants `Valor Unitário` and `Valor Total` columns in `OrcamentoDetalhes.tsx` to show the actual calculated values instead of "A consultar".
- **Current State:** The code currently prioritizes `pricing.venda_unit` from the JSON `info`.
- **Issue:** It seems the `pricing` object might not be correctly populated or structured in the saved JSON, or the fallback logic isn't catching all cases.
- **Fix:**
    - I will update `OrcamentoDetalhes.tsx` to expand its fallback logic.
    - **Logic:**
        1. Try `info.pricing.venda_unit[idx]`.
        2. Try `info.pricing.valor_venda[idx] / qtd`.
        3. Try `valor_qtd[idx] / qtd` (from the legacy columns).
        4. If all else fails, use the base `valor_unitario` of the product * factor.
    - I will ensure the formatting uses `formatCurrency` correctly.
    - I will verify that the "Total" column also follows this robust logic.

**Files to Modify:**
- `src/pages/OrcamentoDetalhes.tsx`: Update image error handling and value calculation logic.
- `src/pages/OrcamentoForm.tsx`: Ensure image error handling is consistent here too (as seen in the read).