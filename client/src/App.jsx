import { useEffect } from 'react'
import './App.css'
import AppRoutes from './routes/AppRoutes'
import { useDispatch } from 'react-redux'
import { getGuides } from './redux/features/GuidesSlice'
import { productsListRequest } from './redux/features/ProductSlice'
import { userInfoRequest } from './redux/features/UserAuthSlice'


function App() {
  const dispatch = useDispatch();
  useEffect(() => {
      dispatch(userInfoRequest());
      dispatch(getGuides());
      dispatch(productsListRequest());
  },[])

  return (
    <div>
     <AppRoutes/>
    </div>
  )
}

export default App
