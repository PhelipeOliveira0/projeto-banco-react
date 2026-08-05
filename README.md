# Como configurar

Antes de rodar o projeto, é necessário criar um banco no Supabase e criar 3 tabelas: uma **transaction_type**, **transaction** e a última vai ser a default de autenticação.

## Tabelas

### transaction_type

- id (int8)
- created_at (timestamptz)
- display (varchar)

- cadastrar 3 tipos de transações (Depósito, Saque, Transferência)


### transaction

- id (int8)
- created_at (timestamptz)
- value (float4)
- user_id (uuid) - linkar com o id da tabela default de autenticação
- transaction_type_id (int8) - linkar com o id da tabela transaction_type



