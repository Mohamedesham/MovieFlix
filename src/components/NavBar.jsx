"use client";

import Link from "next/link";
import React from "react";
import AuthButtons from "./AuthButtons";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top px-4 py-2">
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-3 text-danger" href="/">
          Movie<span className="text-light">Flix</span>
        </Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link text-light" href="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" href="/favourite">
                Favourite
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" href="/trendy">
                Trendy
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" href="/download">
                Download
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" href="/about">
                About
              </Link>
            </li>
          </ul>
          <div className="d-flex align-items-center">
            <AuthButtons />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
