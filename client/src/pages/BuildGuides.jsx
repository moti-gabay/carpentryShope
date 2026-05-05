import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {FcLike} from 'react-icons/fc'
import {AiOutlineLike,AiFillLike} from 'react-icons/ai'
import { useEffect } from 'react';
import { addToFavoriteRequest, removeFromFavoriteRequest } from '../redux/features/UserAuthSlice';
import Loading from '../components/Loading';

const BuildGuides = () => {
  const {user} = useSelector(store => store.userAuthReducer);
  const {guides, loading, error} = useSelector((store)=>store.guidesReducer);
  const dispatch = useDispatch();

  const handeleManageFavorite = (id) => {
    if (user.favoriteGuides.find(item => item == id)) {
      dispatch(removeFromFavoriteRequest(id))
    }
    else {
      dispatch(addToFavoriteRequest(id));
    }
  }
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto', 
    })
  }, [])

  return (
    <div className='mx-[3%] pb-[2%]'>
        <h1 className='text-3xl md:text-4xl lg:text-5xl text-amber-900 font-semibold mb-[3%] font-serif'>Build guides:</h1>
        {loading && <Loading />}
        <div 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {guides?.map((guide, i) => (
          <div key={i} className="rounded-none h-[360px] w-full bg-slate-50 mx-auto shadow-md hover:shadow-xl hover:duration-300 relative">
          <img
            className='w-full h-[50%]'
            src={guide.img_url}
            alt="Furniture"
            />
          <div className="p-0 pt-3 relative">
            <div className="mb-2 px-2">
              <h5
              test-id="guideTitle" 
              className="text-amber-900 font-serif text-lg font-semibold mb-2 pe-5">{guide.title}</h5>
              <p className='text-sm '>{guide.introduction?.substring(0,110)} [...]</p>
            </div>
            {user && user.favoriteGuides.find(item => item == guide._id) && 
            <FcLike 
            test-id="likedTrue"
            className='absolute top-0.5 right-1 text-2xl'/>}
          </div>
          <div>
            {user && <button 
            test-id="likeGuideBtn"
            onClick={() => handeleManageFavorite(guide._id)}
            className='text-3xl mb-1 absolute bottom-0 left-2 hover:scale-110'>{user.favoriteGuides.find(item => item == guide._id) ? <AiFillLike/> : <AiOutlineLike/>}
            </button>}
              <Link 
              to={`/singleBuildGuide/${guide._id}`}
              className="absolute bottom-0 right-0 text-white  font-serif text-lg sm:text-base md:text-xs bg-black border-0 p-2 hover:scale-105"
              >Read more</Link>
            </div>
        </div>
        ))}
        </div>
    </div>
  )
}

export default BuildGuides