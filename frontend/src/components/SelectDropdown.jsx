import React, { useEffect, useRef, useState } from "react";
import "./SelectDropdown.css";
import { IoIosArrowDown } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";
import { FaUserPlus } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { createProfile } from "../features/profileSlice";

const SelectDropdown = ({
  name = "Select",
  data = [],
  multiselect = false,
  width = "16rem",
  showAddProfile = false,
  onChange,
  value,
}) => {
  const [showDropDown, setShowDropDown] = useState(false);
  const [addBtn, setAddBtn] = useState(false);
  const [selectedUser, setSelectedUser] = useState(multiselect ? [] : null);
  const [search, setSearch] = useState("");
  const [newUserName, setnewUserName] = useState("");

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropDown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  useEffect(() => {
    if (multiselect) {
      if (Array.isArray(value)) {
        setSelectedUser(value);
      }
    } else {
      if (value) {
        setSelectedUser(value);
      }
    }
  }, [value, multiselect]);



  const handleSelection = (item) => {
    if (multiselect) {
      const exist = selectedUser.some((u) => u._id === item._id);
      const newValue = exist
        ? selectedUser.filter((val) => val !== item)
        : [...selectedUser, item];
      setSelectedUser(newValue);
      onChange?.(newValue);
    } else {
      let newValue;
      if (selectedUser === item) {
        newValue = null;
      } else {
        newValue = item;
      }

      setSelectedUser(newValue);
      setShowDropDown(false);
      onChange?.(newValue);
    }
  };



  const filteredData = data.filter((val) =>
    val.name.toLowerCase().includes(search.toLowerCase()),
  );

  const dispatch = useDispatch();

  const handleAddUser = () => {
    dispatch(
      createProfile({
        name: newUserName,
        timezone: "Asia/Kolkata",
      }),
    );
    setnewUserName("");
    setAddBtn(false);
  };

  
  return (
    <div className="userSelection" ref={dropdownRef}>
      <div
        className="selectUser"
        style={{ width }}
        onClick={(e) => {
          e.preventDefault();
          setShowDropDown(!showDropDown);
        }}
      >
        <div className="inbox">
          {multiselect
            ? selectedUser?.length > 1
              ? `${selectedUser?.length} profiles selected`
              : selectedUser[0]?.name || name
            : selectedUser?.name || name}
        </div>
        <IoIosArrowDown />
      </div>
      {showDropDown && (
        <div className="dropdown">
          <div className="search-wrapper">
            <input
              className="dropSearch"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
            />
            <span className="search-icon">
              <IoSearch />
            </span>
          </div>

          <div className={`userList  ${filteredData.length === 0 ? `noData` :``}`}>
            {filteredData.length === 0 ? (
              <div className="noData">No data found</div>
            ) : (
              filteredData.map((us, index) => {
                return (
                  <>
                    <div
                    key={index}
                      className={`user ${
                        multiselect
                          ? selectedUser?.includes(us)
                            ? "current"
                            : ""
                          : selectedUser === us
                            ? "current"
                            : ""
                      }`}
                      onClick={() => handleSelection(us)}
                    >
                      {(multiselect
                        ? selectedUser?.includes(us)
                        : selectedUser === us) && (
                        <span className="check-icon">
                          <FaCheck />
                        </span>
                      )}
                      <p>{us.name}</p>
                    </div>
                  </>
                );
              })
            )}
          </div>
          {showAddProfile && (
            <div className="addProfile">
              {addBtn && (
                <input
                  className="addProfileInput"
                  type="text"
                  onChange={(e) => {
                    e.preventDefault();
                    setnewUserName(e.target.value);
                  }}
                />
              )}

              {addBtn ? (
                <button className="addProfileBtn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleAddUser();
                  }}
                >
                  {<FaUserPlus />}Add
                </button>
              ) : (
                <button
                className="addProfileBtn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setAddBtn(true);
                  }}
                >
                  {<FaUserPlus />}Add Profile
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SelectDropdown;
