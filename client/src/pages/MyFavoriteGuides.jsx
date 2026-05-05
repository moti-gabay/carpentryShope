import React, { useEffect, useState } from 'react'
import AuthUser from '../auth/AuthUser'
import { useDispatch, useSelector } from 'react-redux'
import { FcLike } from 'react-icons/fc'
import { BsFillTrash3Fill } from 'react-icons/bs'
import { Link } from 'react-router-dom';
import { removeFromFavoriteRequest } from '../redux/features/UserAuthSlice'
import Loading from '../components/Loading'

const MyFavoriteGuides = () => {
  const { user, loading } = useSelector((store) => store.userAuthReducer);
  const { guides, error } = useSelector((store) => store.guidesReducer);
  const dispatch = useDispatch();
  const [favorite, setFavorite] = useState([]);

  const handeleRemoveFavorite = (id, title) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${title}"?`);
    if (confirmed) {
      dispatch(removeFromFavoriteRequest(id))
    }
  }

  useEffect(() => {
   
    const resultArray = guides.filter((guide) => user.favoriteGuides.includes(guide._id.toString()));
    setFavorite(resultArray);
 
  }, [guides, user])

  return (
    <div>
      <AuthUser />
      <div className='mx-[3%] pb-[20%]'>
        <h1 className='text-3xl md:text-4xl lg:text-5xl text-amber-900 font-semibold mb-[3%] font-serif'>My Favorite Guides:</h1>
        {loading && <Loading />}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {favorite?.map((guide, i) => (
            <div key={i} className="rounded-none h-[360px] w-full bg-slate-50 mx-auto shadow-md hover:shadow-xl hover:duration-300 relative">
              <img
                className='w-full h-[50%]'
                src={guide.img_url}
                alt="Furniture"
              />
              <div className="p-0 pt-3 relative">
                <div className="mb-2 px-2">
                  <h5 className="text-amber-900 font-serif text-lg font-semibold mb-2 pe-5">{guide.title}</h5>
                  <p className='text-sm '>{guide.introduction?.substring(0, 110)} [...]</p>
                </div>
                {user.favoriteGuides.find(item => item == guide._id) && <FcLike className='absolute top-0.5 right-1 text-2xl' />}
              </div>
              <div>
                <button
                  onClick={() => handeleRemoveFavorite(guide._id, guide.title)}
                  className='text-lg text-red-500 mb-1 absolute bottom-0 left-2 hover:scale-110 flex items-center gap-1'>Remove<BsFillTrash3Fill /></button>
                <Link
                  to={`/singleBuildGuide/${guide._id}`}
                  className="absolute bottom-0 right-0 text-white  font-serif text-lg sm:text-base md:text-xs bg-black border-0 p-2 hover:scale-105"
                >Read more</Link>
              </div>
            </div>
          ))}
        </div>
        {favorite.length == 0 && !loading && <div className="text-center mt-5">
          <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-1'>Your Favorite List Empty...</h2>
          <h3 className='text-lg sm:text-xl md:text-2xl lg:text-xl'>Go To
            <Link to={'/buildGuides'} className='text-amber-800 hover:text-amber-700 border-b border-amber-800 hover:border-amber-700 hover:scale-110 mx-1.5'>
              Build Guides
            </Link>
            To Add To Your List
          </h3>
        </div>}

      </div>
    </div>
  )
}

export default MyFavoriteGuides