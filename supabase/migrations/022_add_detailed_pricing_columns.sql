-- Adicionar colunas detalhadas de precificação à tabela products_solicitacao
-- Para suportar o salvamento completo de todos os campos da tela de orçamento

ALTER TABLE products_solicitacao 
ADD COLUMN IF NOT EXISTS frete_forn_1 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS frete_forn_2 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS frete_forn_3 DECIMAL(10,2) DEFAULT 0,

ADD COLUMN IF NOT EXISTS frete_cliente_1 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS frete_cliente_2 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS frete_cliente_3 DECIMAL(10,2) DEFAULT 0,

ADD COLUMN IF NOT EXISTS person_1 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS person_2 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS person_3 DECIMAL(10,2) DEFAULT 0,

ADD COLUMN IF NOT EXISTS layout_1 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS layout_2 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS layout_3 DECIMAL(10,2) DEFAULT 0,

ADD COLUMN IF NOT EXISTS custo_unit_1 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS custo_unit_2 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS custo_unit_3 DECIMAL(10,2) DEFAULT 0,

ADD COLUMN IF NOT EXISTS venda_unit_1 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS venda_unit_2 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS venda_unit_3 DECIMAL(10,2) DEFAULT 0,

ADD COLUMN IF NOT EXISTS valor_venda_1 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS valor_venda_2 DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS valor_venda_3 DECIMAL(10,2) DEFAULT 0;

-- Adicionar comentários
COMMENT ON COLUMN products_solicitacao.frete_forn_1 IS 'Frete Fornecedor para Qtd 1';
COMMENT ON COLUMN products_solicitacao.frete_cliente_1 IS 'Frete Cliente para Qtd 1';
COMMENT ON COLUMN products_solicitacao.person_1 IS 'Custo de Personalização para Qtd 1';
COMMENT ON COLUMN products_solicitacao.layout_1 IS 'Custo de Layout para Qtd 1';
COMMENT ON COLUMN products_solicitacao.custo_unit_1 IS 'Custo Unitário para Qtd 1';
COMMENT ON COLUMN products_solicitacao.venda_unit_1 IS 'Valor de Venda Unitário para Qtd 1';
COMMENT ON COLUMN products_solicitacao.valor_venda_1 IS 'Valor Total de Venda para Qtd 1';

-- Permissões (embora já devam existir na tabela, reforçando)
GRANT SELECT, INSERT, UPDATE, DELETE ON products_solicitacao TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON products_solicitacao TO authenticated;
