import { useAppSelector, useAppDispatch } from '../hooks/hooks'
import { getFigures, setFigures } from '../store/slices/figureSlice'


const Home = () => {
    const figures = useAppSelector(getFigures)
  const dispatch = useAppDispatch()
  console.log('xxx', figures)
  return (
    <div onClick={()=> dispatch(setFigures(['1', '2', '3', '4']))}>Home</div>
  )
}

export default Home