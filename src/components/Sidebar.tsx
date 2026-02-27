import React from "react";
import "../App.css";
// import { useCounter } from '../context/useCounter';
import { useZustStore } from "../store/zuststore";
function Sidebar() {
  // const { value, increment, decrement , MAX , MIN ,} = useCounter();
  const {
    filterdata,
    setFilterData,
    minValue,
    maxValue,
    increment,
    Zustvalue,
    decrement,
  } = useZustStore();
  // console.log("Zustand input data", filterdata);
  return (
    <main className="sidebar mt-2">
      <div className="child">
        <div className="price-input">
          <p className="fs-5 mt-3">Upto:-</p>
          <div className="btns d-flex align-items-center justify-content-center g-4">
            <button
              disabled={Zustvalue <= minValue}
              onClick={decrement}
              className="btn btn-link p-0 text-decoration-none fs-4"
            >
              -
            </button>
            <input
              type="number"
              value={Zustvalue}
              readOnly
              style={{ maxWidth: "60px", textAlign: "center" }}
            />
            {/* <p className='fs-5 mt-3'>{value}</p>  */}
            <button
              className="btn btn-link p-0 text-decoration-none fs-4"
              disabled={Zustvalue >= maxValue}
              onClick={increment}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <hr className="hr" />
      <div className="child">
        <div className="categories-parent">
          <p className="fs-5">Category:-</p>
          <select
            name="category"
            id="categories"
            onChange={(e) =>
              setFilterData({ ...filterdata, category: e.target.value })
            }
          >
            <option value="All" defaultValue={"All"}>
              All
            </option>
            <option value="Electronic">Electronic</option>
            <option value="Clothing">Clothing</option>
            <option value="Shoes">Shoes</option>
          </select>
        </div>
      </div>
      <hr className="hr" />

      <div className="child px-2 ">
        <div className="categories-parent">
          <p className="fs-5">InStock:-</p>
          <input
            type="checkbox"
            name="stock"
            id="checkbox"
            className="form-check-input mt-2 ms-2"
            onChange={(e) =>
              setFilterData({ ...filterdata, stock: e.target.checked })
            }
          />
        </div>
      </div>
    </main>
  );
}

export default React.memo(Sidebar);
