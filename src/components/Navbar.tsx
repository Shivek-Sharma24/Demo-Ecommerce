import React from "react";
import "../App.css";
import { Link } from "react-router-dom";
import { useZustStore } from "../store/zuststore";
import { useLocation } from "react-router-dom";
// import { useCounter } from "../context/useCounter";
function Navbar() {
  // const {cart} = useCounter()
  
  const {cartZust} = useZustStore();
  const location = useLocation();
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary border fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand fs-4 fw-semibold" href="#">
            ShopBar
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                {location.pathname !== "/" && <Link className="nav-link" to={"/"}>
                  Home
                </Link>}
              </li>
              {/* <li className="nav-item">
                <a className="nav-link disabled" href="#" aria-disabled="true">
                  Disabled
                </a>
              </li> */}
            </ul>
            <Link to={"/carts"}>
              <li className="nav-link cart-wrapper ">
                <i className="fa-solid fa-cart-shopping fs-2 cart-icon mt-1"></i>
                <span className="cart-count">{cartZust.length}</span>
              </li>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}

export default React.memo(Navbar);
