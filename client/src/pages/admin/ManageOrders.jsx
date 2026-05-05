import React, { useEffect, useRef, useState } from "react";
import { BsTrash3, BsSearch } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteOrderRequest,
  ordersListRequest,
} from "../../redux/features/OrderSlice";
import Modal from "../../modal/Modal";
import OrderDetails from "../../components/admin/OrderDetails";
import SelectYearReport from "../../components/admin/SelectYearReport";
import Loading from "../../components/Loading";

const ManageOrders = () => {
  const { orders, loading } = useSelector((store) => store.ordersReducer);
  const searchUserNameRef = useRef();
  const [yearInput, setYearInput] = useState(new Date().getFullYear());
  const [openModal, setOpenModal] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const handleOrderDetails = (order) => {
    setOpenModal(true);
    setOrderDetails(order);
  };

  const handleDelete = (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${name} order?`
    );
    if (confirmed) {
      dispatch(deleteOrderRequest(id));
    }
  };

  const handleSearch = () => {
    setSearch(searchUserNameRef.current.value);
  };

  useEffect(() => {
    dispatch(ordersListRequest(yearInput));
  }, [yearInput]);

  let filteredOrders = orders.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/6170154/pexels-photo-6170154.jpeg?auto=compress&cs=tinysrgb&w=800')`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="pb-[10%]">
        <div className=" relative">
          <h1 className="text-slate-200 text-center text-2xl sm:text-5xl lg:text-7xl font-serif pt-[4%] pb-[2%]">
            Manage your orders:
          </h1>
          <div className="flex items-center gap-1 sm:gap-2 bg-white rounded-3xl w-[50%] sm:w-[30%] md:w-[25%] lg:w-[20%] mx-auto mb-[3%] px-2 p-1 shadow-lg">
            <BsSearch className="text-sm sm:text-lg" />
            <input
              ref={searchUserNameRef}
              onChange={handleSearch}
              className="placeholder:text-xs text-xs sm:placeholder:text-sm sm:text-base w-[90%] focus:outline-none"
              type="text"
              placeholder="Type user name..."
            />
          </div>
          <div className="absolute top-10 right-10">
            <SelectYearReport
              yearInput={yearInput}
              setYearInput={setYearInput}
            />
          </div>
          {loading && <Loading />}
          {filteredOrders.length > 0 ? 
            <table className="table-auto text-start border border-collapse w-[99%] sm:w-[90%] md:w-[80%] mx-auto shadow-lg text-xs sm:text-base md:text-lg">
              <thead className="border bg-slate-200">
                <tr>
                  <th className="text-start w-[20%] sm:ps-3 py-2 sm:py-3 md:py-4">
                    Name
                  </th>
                  <th className="text-start w-[16%]">Order in:</th>
                  <th className="text-start w-[16%]">Status</th>
                  <th className="text-start w-[10%]">More</th>
                  <th className="text-center w-[5%]">Delete</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order, i) => (
                  <tr key={i} className="bg-slate-50">
                    <td className="border-b sm:ps-3 py-1 sm:py-2">
                      {order.name}
                    </td>
                    <td className="border-b">
                      {order.createdAt.substring(2, 10).split("-").join("/")}
                    </td>
                    <td
                      className={`border-b ${
                        order.status == "late"
                          ? "font-semibold text-red-600"
                          : ""
                      }`}
                    >
                      {order.status}
                    </td>
                    <td className="border-b">
                      <button
                        onClick={() => handleOrderDetails(order)}
                        className="px-1 bg-green-400 rounded-md hover:scale-105"
                      >
                        Details
                      </button>
                    </td>
                    <td className="border-b text-center">
                      <BsTrash3
                        onClick={() => handleDelete(order._id, order.name)}
                        className="text-center cursor-pointer mx-auto text-base sm:text-xl md:text-2xl text-red-600 hover:scale-125 hover:duration-100"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table> : 
            <div className=" text-center mt-[5%]">
              <span className="bg-slate-100 rounded-lg shadow-lg text-5xl text-center p-5">No orders found..</span>
            </div>
          }
        </div>
        {/* modal here */}
        <Modal
          openModal={openModal}
          setOpenModal={setOpenModal}
          order={orderDetails}
        >
          <OrderDetails />
        </Modal>
      </div>
    </div>
  );
};

export default ManageOrders;
