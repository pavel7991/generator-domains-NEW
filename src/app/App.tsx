import {ToastContainer} from "react-toastify";
import DomainGeneratorPage
  from "../pages/DomainGeneratorPage.tsx";

function App() {

  return (
    <div className='bg-slate-800 text-white min-h-screen'>
      <DomainGeneratorPage />
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </div>
  )
}

export default App
