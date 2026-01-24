
# 1. Documentação de Erro de Login (Vendas 04)
Será criado o arquivo `docs/ERROR_REPORT_LOGIN_VENDAS04.md` detalhando:
- O erro `AuthApiError: invalid_credentials` (código 400).
- Causa raiz: Inconsistência entre a tabela `auth.users` e `public.consultores` (corrigido anteriormente) somado a uma senha incorreta/desatualizada.
- Solução aplicada: Sincronização da tabela de consultores e redefinição de senha para `natureza.vendas`.

# 2. Correção do Erro de Coluna `preco_unitario`
A análise dos logs e do schema do banco confirmou que a coluna `preco_unitario` **não existe** na tabela `products_solicitacao`. As colunas corretas são `valor_unitario` e `valor_total`.

## Plano de Ação Técnica:
1.  **Editar `src/pages/OrcamentoForm.tsx`**:
    -   Localizar a construção do objeto `produtoProcessado`.
    -   Remover ou renomear a propriedade `preco_unitario`.
    -   Garantir que o valor seja mapeado corretamente para `valor_unitario` (já existente no schema).
    -   O código atual já possui `valor_unitario`, então a propriedade `preco_unitario` é redundante e causadora do erro. Ela será removida.

2.  **Verificação**:
    -   O erro `Could not find the 'preco_unitario' column` deve desaparecer ao salvar o orçamento.
    -   Os valores serão persistidos corretamente nas colunas `valor_unitario` e `valor_total` conforme schema verificado.

3.  **Limpeza**:
    -   Remover scripts de verificação temporários (`check-schema.js`, etc).
