import Navbar from './components/navbar'
import TransectionForm from './components/TransectionForm'
import ListExpense from './components/ListExpense'
import { TransactionProvider } from './context/TransactionContext'
import SummaryCards from './components/SummaryCards'

function App() {
  

  return (
    <>
    <TransactionProvider>
      <div className="App min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-4xl mx-auto p-6">
          <SummaryCards />
          <TransectionForm />
          <ListExpense />
        </main>
      </div>
    </TransactionProvider>
  </>

  )
}
export default App
