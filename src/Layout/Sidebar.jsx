
import React, { useState } from "react";
import { IoIosArrowBack, IoIosArrowDown } from "react-icons/io";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/Images/newlogocolored.png";
import { AiOutlineLogout } from "react-icons/ai";
import shortlogo from '../assets/Images/shortlogo.png'
import dashboard from '../assets/Images/dashboard.png'
import sales from '../assets/Images/sales.png'
import Activity from '../assets/Images/activity.png'
import marketing from '../assets/Images/marketing.png' 
import support from '../assets/Images/support.png'
import automation from '../assets/Images/automation.png'
import fieldsales from '../assets/Images/fieldsales.png'
import workflow from '../assets/Images/workflow.png'


// ✅ Sections array with Dashboard path added
const sections = [
  {
    title: "Dashboard",
    icon: dashboard,
    path: "/dashboard", // 👈 path for direct navigation
  },
  {
    title: "Sales",
    icon: sales,
    subMenu: [
      { title: "Leads", path: "/view-lead" },
      { title: "Contact", path: "/view-contact" },
      { title: "Account", path: "/view-account" },
      { title: "Deals", path: "/view-deal" },
      { title: "Sales Analytics", path: "/sales-analytics" }
    ],
  },
  {
    title: "Activities",
    icon: Activity,
    subMenu: [
      { title: "Tasks", path: "/view-task" },
      { title: "Meetings", path: "/view-meeting" },
      { title: "Calls", path: "/view-call" },
    ],
  },
  {
    title: "Marketing",
    icon: marketing,
    subMenu: [
      { title: "Campaigns", path: "/view-campaigns" },
      { title: "Landing Page", path: "/view-landing" },
      { title: "Market Analytics", path: "/market-analytics" },

    ],
  },
  {
    title: "Support",
    icon: support,
    subMenu: [
      { title: "Ticket", path: "/view-ticket" },
      { title: "Knowledge Base", path: "/view-knowledge" },
      { title: "Support Analytics", path: "/support-analytics" },
      { title: "Solution", path: "/view-solution" },
      { title: "Cases", path: "/view-case" },

    ],
  },
  {
    title: "Automation",
    icon: automation,
    subMenu: [
      { title: "Automation Module", path: "/automation" },
    ],
  },
  {
    title: "Field Sales",
    icon: fieldsales,
    subMenu: [
      { title: "Field Sales Module", path: "/field-sales" },
    ],
  },
  {
    title: "Work Flow",
    icon: workflow,
    subMenu: [
      { title: "Work Flow Module", path: "/work-flow" },
    ],
  },
];



const Sidebar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState(null);
  const location = useLocation();
  const handleLogout = () => {
    // If you are storing login info in localStorage/sessionStorage, clear it
    // localStorage.removeItem("token");

    navigate("/login"); // 👈 redirect to login page
  };

  const toggleSubMenu = (index) => {
    setActiveMenu(activeMenu === index ? null : index);
  };

  return (
    <div className="flex h-screen">
      <div
        className={`${open ? "w-64" : "w-20"} duration-300 p-5 pt-8 bg-[#001B48] relative overflow-y-auto`}
      >
        {/* Toggle Button */}
        <div
          className={`h-[35px] w-[35px] bg-white rounded-full text-[20px] flex justify-center items-center border-2 border-[#001B48] absolute cursor-pointer top-[8px] right-[1px] ${!open ? "rotate-180" : ""
            }`}
          onClick={() => setOpen(!open)}
        >
          <IoIosArrowBack />
        </div>

        {/* Logo */}
        <div className="flex items-center justify-center mb-6">
          {open ? (
            <img
              src={logo}
              alt="Logo"
              className="h-[40px] duration-300"
            />
          ) : (
            <img
              src={shortlogo}
              alt="Short Logo"
              className="h-[40px] duration-300"
            />
          )}
        </div>

        {/* Menu List */}
        <ul className="space-y-2">
          {sections.map((section, index) => (
            <li key={index}>
              {section.subMenu ? (
                <>
                  {/* Section with submenu */}
                  <div
                    onClick={() => toggleSubMenu(index)}
                    className={`flex items-center justify-between cursor-pointer text-gray-300 p-2 rounded-md hover:bg-[#02457A] ${activeMenu === index ? "bg-[#02457A]" : ""
                      }`}
                  >
                    <div className="flex items-center gap-x-3">
                     <img src={section.icon} alt={section.title} className="h-8 w-8" />
                      {open && <span className="text-sm font-medium">{section.title}</span>}
                    </div>
                    {open && (
                      <IoIosArrowDown
                        className={`transition-transform duration-300 ${activeMenu === index ? "rotate-180" : ""
                          }`}
                      />
                    )}
                  </div>

                  {/* Submenu */}
                  {activeMenu === index && open && (
                    <ul className="ml-8 mt-1 space-y-1">
                      {section.subMenu.map((sub, subIndex) => (
                        <Link key={subIndex} to={sub.path}>
                          <li
                            className={`text-gray-300 text-sm p-2 rounded-md cursor-pointer hover:bg-[#035397] ${location.pathname === sub.path ? "bg-[#035397] text-[#02457A]" : ""
                              }`}
                          >
                            {sub.title}
                          </li>
                        </Link>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                /* ✅ Direct link (like Dashboard) */
                <Link to={section.path}>
                  <div
                    className={`flex items-center gap-x-3 text-gray-300 p-2 rounded-md cursor-pointer hover:bg-[#02457A] ${location.pathname === section.path ? "bg-[#035397] text-[#02457A]" : ""
                      }`}
                  >
               <img src={section.icon} alt={section.title} className="h-8 w-8" />
                    {open && <span className="text-sm font-medium">{section.title}</span>}
                  </div>
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Logout */}
        <div onClick={handleLogout} className="mt-6 text-gray-300 flex items-center gap-x-3 cursor-pointer p-2 rounded-md hover:bg-[#02457A]">
          <AiOutlineLogout />
          {open && <span>Logout</span>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
