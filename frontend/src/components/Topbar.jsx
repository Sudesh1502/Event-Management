import React, { useEffect, useRef, useState } from "react";
import "./Topbar.css";
import { IoIosArrowDown } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";
import SelectDropdown from "./SelectDropdown";

import { useDispatch, useSelector } from "react-redux";
import {
  fetchProfiles,
  setSelectedProfile,
} from '../features/profileSlice.js'
const Topbar = () => {
  
  const dispatch = useDispatch();

  const { list: users, selectedProfile, loading } = useSelector(
    (state) => state.profiles
  );

  useEffect(() => {
    dispatch(fetchProfiles());
  }, [dispatch]);


  useEffect(() => {
    console.log(selectedProfile)
  }, [selectedProfile]);



  const userRef = useRef(null);

  
  return (
    <div className="topbar">
      <div className="title">
        <h1>Event Management</h1>
        <p>Create and manage events across multiple timezones.</p>
      </div>

      <SelectDropdown
        name={selectedProfile?.name}
        data={users}
        width="16rem"
        multiselect={false}
        showAddProfile={true}
        onChange={(user) => dispatch(setSelectedProfile(user))}
      />
    </div>
  );
};

export default Topbar;
