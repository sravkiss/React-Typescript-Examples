import { Routes, Route } from 'react-router-dom'
import './App.css'
import { Button } from './components/Button'
import { ListItems, type ListItemsProps } from './components/ListItems'
import { NavBar } from './components/NavBar'

function App() {

    const listProps: ListItemsProps = {winners: [
      {name:'Marie Curie', field:'Physics'},
      {name:'Mother Teresa', field:'Peace'},
      {name: 'Andrey Sakharov', field:'Chemistry'}
    ]}

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<ListItems winners={ listProps.winners }/>}> </Route>
        <Route path='about' element={
          <div className="card">
            <Button title='Sign Out' onClick={()=> alert("Sign Out")} />
          </div>
        }></Route>
      </Routes>
    </>
  )
}

export default App
