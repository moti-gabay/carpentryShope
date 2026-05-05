import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {BsTrash3} from 'react-icons/bs'
import {FaEdit, FaPlus} from 'react-icons/fa'
import { changeInStockRequest, deleteProductRequest } from '../../redux/features/ProductSlice'
import Modal from '../../modal/Modal'
import AddEditProduct from '../../forms/admin/AddEditProduct'
import Loading from '../../components/Loading'


const ManageProducts = () => {
  const {products, loading} = useSelector(store => store.productsReducer);
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const [productEdit, setProductEdit] = useState(null);

  const handleAddition = () => {
    setProductEdit(null)
    setOpenModal(true);
  }

  const handleDelete = (id, name) => {
    const confirmed = window.confirm(`Are you sure you want to delete ${name}?`);
    if (confirmed) {
      dispatch(deleteProductRequest(id));
    }
  }

  const handleEdit = (item) => {
    setProductEdit(item)
    setOpenModal(true)
  }

  const handleChangeInStock = (bodyData) => {
      dispatch(changeInStockRequest(bodyData));
  }

  return (
    <div className='md:min-h-screen'
    style={{

      backgroundImage: `url('https://images.pexels.com/photos/164686/pexels-photo-164686.jpeg?auto=compress&cs=tinysrgb&w=800')`,
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat' 
    }}>
      <div className="pt-[2%] pb-[10%]">
      {loading && <Loading />}
        {products && !loading &&
        <div className="">
          <div className="mb-[3%]">
            <h1 className='text-center text-2xl sm:text-5xl lg:text-6xl font-serif my-[1%] sm:mb-[2%] lg:mb-[2.5%] text-slate-100'>Manage your products:</h1>
            <button 
            onClick={() => handleAddition()}
            className="bg-green-400 text-xs sm:text-base md:text-lg px-2 sm:px-4 py-2 lg:px-5 lg:py-3 rounded-md font-semibold flex items-center justify-center gap-1 mx-auto font-serif hover:bg-green-500 hover:scale-105 hover:shadow-lg">
              Add New Product <FaPlus />
            </button> 
          </div>
          <table className="table-auto text-start border border-collapse w-[99%] sm:w-[90%] md:w-[80%] mx-auto shadow-lg text-xs sm:text-md md:text-lg"> 
              <thead className="border bg-slate-200">
                <tr>
                  <th className="w-[4%]">No.</th>
                  <th className="text-start py-3 w-[20%] ps-3">Wood type</th>
                  <th className="text-start w-[20%]">
                    Price 
                    <br className='sm:hidden'/> 
                    <span className='text-xs'> (Sq. m)</span>
                  </th>
                  <th className="text-start w-[10%]">CreatedAt</th>
                  <th className="text-center w-[15%]">Delete / Edit</th>
                  <th className='text-center w-[15%]'>inStock</th>
                </tr>
              </thead>
              <tbody>
                {products?.map((item,i) => {
                  const {name, pricePerCm, inStock, createdAt, _id} = item;
                  return (
                    <tr 
                    key={i}
                    className={`bg-slate-50 ${inStock ? "" : " line-through"}`}>
                      <td className="text-center py-1.5 border-b border-e">{i+1}</td>
                      <td className="border-b ps-3">{name}</td>
                      <td className="border-b">{pricePerCm * 10000}</td>
                      <td className="border-b">{createdAt.substring(2,10).split('-').join('/')}</td>
                      <td className="border-b text-center">
                        <div className="flex justify-center gap-0.5 sm:gap-3">
                          <BsTrash3 
                          onClick={() => handleDelete(_id, name)}
                          className="cursor-pointer text-lg sm:text-xl md:text-2xl text-red-600 hover:scale-125 hover:duration-100"/> 
                          <FaEdit 
                          onClick={() => handleEdit(item)}
                          className="cursor-pointer text-lg sm:text-xl md:text-2xl text-green-600 hover:scale-125 hover:duration-100"/>
                        </div>
                      </td>
                      <td className="border-b text-center ">
                      <input 
                      onClick={() => handleChangeInStock({inStock:!inStock, id:_id})}
                      type="checkbox" className="toggle toggle-success toggle-sm sm:toggle-md flex mx-auto" defaultChecked={inStock} />
                      </td>
                    </tr>
                )})}
              </tbody>
            </table>
          </div>}
          <Modal setOpenModal={setOpenModal} openModal={openModal} productEdit={productEdit} setProductEdit={setProductEdit}>
            <AddEditProduct productEdit={productEdit}/>
          </Modal>
        </div>
    </div>
  )
}

export default ManageProducts