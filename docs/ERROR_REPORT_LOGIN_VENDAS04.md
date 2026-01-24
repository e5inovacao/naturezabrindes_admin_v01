# Relatório de Incidente: Erro de Login (Vendas 04)

**Data:** 22/01/2026  
**Sistema:** NB Admin  
**Severidade:** Alta (Bloqueio de acesso de usuário)

---

## 1. Descrição do Erro

O usuário `vendas04@naturezabrindes.com.br` reportou incapacidade de acessar o sistema, recebendo a seguinte mensagem de erro no console:

```json
[error] Erro no login: {
  "__isAuthError": true,
  "name": "AuthApiError",
  "status": 400,
  "code": "invalid_credentials",
  "nonRetryable": true
}
```

## 2. Contexto e Diagnóstico

### Causa Raiz
O problema teve duas origens interligadas:

1.  **Inconsistência de Dados (Auth vs Business Logic):**
    *   O usuário existia no serviço de autenticação do Supabase (`auth.users`), mas **não possuía um registro correspondente na tabela de negócios** `public.consultores`.
    *   O sistema espera que todo usuário autenticado tenha um perfil de consultor associado para carregar permissões e dados.

2.  **Credenciais Inválidas:**
    *   Mesmo após a correção do vínculo do perfil (realizada via script), o erro `invalid_credentials` (código 400) persistiu, indicando que a senha fornecida no login estava incorreta ou dessincronizada.

### Detalhes Técnicos
*   **Endpoint Afetado:** `signIn` (`src/contexts/AuthContext.tsx`).
*   **Código de Erro HTTP:** 400 Bad Request.
*   **Código Interno Supabase:** `invalid_credentials`.

## 3. Solução Implementada

Para resolver o incidente, foram executados os seguintes procedimentos administrativos:

1.  **Sincronização de Perfil:**
    *   Criação manual do registro na tabela `consultores` vinculado ao `auth_user_id` correto (`349f618c-19ff-4843-a712-9170aad86e4f`).
    *   Script utilizado: `check-vendas04.js`.

2.  **Redefinição de Senha:**
    *   Como as credenciais antigas não estavam funcionando, foi realizado um reset forçado de senha via API Admin do Supabase.
    *   **Nova senha temporária definida:** `natureza.vendas`
    *   Script utilizado: `reset-password.js`.

## 4. Validação

Após as correções:
1.  O usuário possui registro válido tanto em `auth.users` quanto em `public.consultores`.
2.  O login deve ser realizado com sucesso utilizando o e-mail `vendas04@naturezabrindes.com.br` e a nova senha.

## 5. Prevenção Futura

*   Revisar o fluxo de cadastro de novos usuários para garantir que a criação na tabela `consultores` seja atômica (via Trigger no banco ou Transaction na API) junto com o cadastro no Auth, evitando usuários "órfãos".
