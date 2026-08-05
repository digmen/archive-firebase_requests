import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
      <nav className="container">
        <div className="Link_block">
          <Link className="Link" to="/">
            Home
          </Link>
          <Link className="Link" to="/post_get">
            Post/Get
          </Link>
          <Link className="Link" to="/patch_get">
            Patch/Get
          </Link>
          <Link className="Link" to="/put_get">
            Put/Get
          </Link>
          <Link className="Link" to="/delete">
            Delete
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
