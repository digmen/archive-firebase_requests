import React from 'react';
import { Route, Routes } from 'react-router-dom';
import HomePage from '../pages/home/HomePage';
import PatchGetPage from '../pages/getpatch/PatchGetPage';
import MainLayout from '../layouts/MainLayout';
import PutGet from '../pages/PutGet';
import Delete from '../pages/delete/Delete';
import PostGet from '../getpost/PostGet';

const MainRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/patch_get" element={<PatchGetPage />} />
        <Route path="/put_get" element={<PutGet />} />
        <Route path="/delete" element={<Delete />} />
        <Route path="/post_get" element={<PostGet />} />
      </Route>
    </Routes>
  );
};

export default MainRoutes;
