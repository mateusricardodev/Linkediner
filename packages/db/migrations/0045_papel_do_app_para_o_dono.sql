-- O withUserContext abre cada transação com SET LOCAL ROLE linkediner_app, para valer o RLS.
-- O Postgres confere essa troca pelo usuário da conexão. Superusuário (o Docker local) sempre pode,
-- mas no Neon a conexão é do dono do banco, que não é superusuário: desde o Postgres 16, criar o
-- papel não dá o direito de assumi-lo, e toda leitura com RLS caía com
-- "permission denied to set role". O GRANT dá só esse direito (SET TRUE), sem herdar os privilégios
-- do papel (INHERIT FALSE). Quem criou o papel na migração 0000 tem ADMIN sobre ele e pode conceder.
GRANT linkediner_app TO CURRENT_USER WITH INHERIT FALSE, SET TRUE;
