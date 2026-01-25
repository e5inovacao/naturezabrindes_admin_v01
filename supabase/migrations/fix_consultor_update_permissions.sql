-- Função segura para atualizar consultor ignorando RLS
-- Necessário pois triggers podem tentar atualizar auth.users e usuários normais não têm permissão

CREATE OR REPLACE FUNCTION update_consultor_secure(
    p_id BIGINT,
    p_nome TEXT,
    p_email TEXT,
    p_telefone TEXT,
    p_ativo BOOLEAN
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER -- Executa com permissões do criador (admin/postgres)
AS $$
DECLARE
    v_consultor_id BIGINT;
    v_auth_user_id UUID;
    v_old_email TEXT;
BEGIN
    -- Verificar se consultor existe
    SELECT id, auth_user_id, email INTO v_consultor_id, v_auth_user_id, v_old_email
    FROM consultores
    WHERE id = p_id;

    IF v_consultor_id IS NULL THEN
        RETURN jsonb_build_object('success', false, 'message', 'Consultor não encontrado');
    END IF;

    -- Atualizar tabela consultores
    UPDATE consultores
    SET 
        nome = p_nome,
        email = p_email,
        telefone = p_telefone,
        ativo = p_ativo,
        updated_at = NOW()
    WHERE id = p_id;

    -- Se o email mudou, tentar atualizar no Auth (opcional, pode falhar se email já existir)
    IF v_old_email IS DISTINCT FROM p_email AND v_auth_user_id IS NOT NULL THEN
        BEGIN
            -- Tentar atualizar email do usuário auth
            UPDATE auth.users
            SET email = p_email, updated_at = NOW()
            WHERE id = v_auth_user_id;
        EXCEPTION WHEN OTHERS THEN
            -- Logar erro mas não falhar totalmente, pois o consultor foi atualizado
            RAISE WARNING 'Erro ao atualizar email no Auth: %', SQLERRM;
        END;
    END IF;

    RETURN jsonb_build_object('success', true, 'message', 'Consultor atualizado com sucesso');
END;
$$;

GRANT EXECUTE ON FUNCTION update_consultor_secure(BIGINT, TEXT, TEXT, TEXT, BOOLEAN) TO authenticated;
