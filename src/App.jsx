import Header from './components/Header'
import Sidebar from './components/Sidebar'
import PostFeed from './components/PostFeed'
import StatusBar from './components/StatusBar'
import './App.css'

function App() {
  return (
    <>
          <Header />

          <div className="app-layout">
            <Sidebar />
            <PostFeed />
          </div>

          <StatusBar />
    </>
  )
}

export default App