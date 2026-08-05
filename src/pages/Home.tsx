import styled from "styled-components"
import { Sidebar } from "../presentation/Sidebar"
import { TransactionForm } from "../components/TransactionForm"
import { Account } from "../presentation/Account"
import { Statement } from "../presentation/Statement"
import { useEffect, useState } from "react"
import { ITransaction } from "../domain/entities/ITransacrion"
import { TransactionSupabaseRepository } from "../infra/supabase/TransactionSupabaseRepository"
import { ListAllTransactions } from "../domain/useCases/ListAllTransactions"

const Main = styled.main`
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    gap: 34px;
`

const listTransaction = new ListAllTransactions(new TransactionSupabaseRepository())

const Home = () => {

  const [transactions, setTransactions] = useState<ITransaction[]>([])

  useEffect(()=>{
     listTransaction.execute().then(data => setTransactions(data));
  },[])

  return (
    <>
      <Sidebar />
      <Main>
        <Account />
        <TransactionForm />
      </Main>
      <div>
        <Statement allTransactions={transactions} />
      </div>
    </>
  )
}

export default Home
