import './App.css'
import TopBar from './topBar.tsx'
import MainPage from './mainPage.tsx'
function App() {
  return (
    <>
      <div className="App">
        {TopBar(0)}
        <MainPage />
        </div>
    </>
  )
}

export default App
