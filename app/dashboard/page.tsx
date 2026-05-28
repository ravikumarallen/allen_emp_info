"use client";

import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import EmployeData from "../components/EmployeData";
import { TfiAlarmClock } from "react-icons/tfi";
import { TfiAnnouncement } from "react-icons/tfi";
import { TfiThumbUp } from "react-icons/tfi";
import { RxAccessibility } from "react-icons/rx"; 
  import { RxArrowUp } from "react-icons/rx";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
    const [totalEmployees, setTotalEmployees] = useState(0);

    useEffect(() => {
      const fetchEmployeeCount = async () => {
        try {
          const response = await fetch("https://dummyjson.com/users");
          const data = await response.json();
          setTotalEmployees(data.users.length);
          console.log("Total Employees:", data.users.length);
        } catch (error) {
          console.error("Failed to fetch employee count:", error);
        }
      };

      if (user) {
        fetchEmployeeCount();
      }
    }, [user]);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <>
      <Navbar />
      <div className= "  bg-gray-100">
      <div className="container p-10 bg-gray-100 w-full mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Welcome, {user.name}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-green-100 p-6 rounded-xl shadow-md">
            <RxAccessibility className="text-6xl font-bold text-green-200 "/>
             <h2 className="text-xl  mb-2 text-gray-500 mt-5">              
              Total Employees
              </h2>

            <p className="flex justify-between text-4xl font-bold text-sky-700">{totalEmployees}
               <span className="flex items-center bg-green-200 text-green-500 px-2 py-0 rounded-lg text-sm">
                 <RxArrowUp className="text-  xl font-bold text-green-600 "/>  11.01% </span>
            </p>
           
            </div>

          <div className="bg-rose-100 p-6 rounded-xl shadow-md">
            <TfiAlarmClock  className="text-6xl font-bold text-rose-200 "/>
            <h2 className="text-xl  mb-2 text-gray-500 mt-5">              
              Active Projects
            </h2>
            <p className="flex justify-between text-4xl font-bold text-gray-600"> 15 <span className="flex items-center bg-rose-200 text-rose-500 px-2 py-0 rounded-lg text-sm">
                 <RxArrowUp className="text-sxl font-bold text-rose-600 "/>  11.01% </span></p>
          </div>

          <div className="bg-fuchsia-100 p-6 rounded-xl shadow-md">
            <TfiAnnouncement  className="text-6xl font-bold text-fuchsia-200 "/>
           <h2 className="text-xl  mb-2 text-gray-500 mt-5">
              Pending Tasks
            </h2>

            <p className="flex justify-between text-4xl font-bold text-gray-500"> 8<span className="flex items-center bg-fuchsia-200 text-fuchsia-500 px-2 py-0 rounded-lg text-sm">
                 <RxArrowUp className="text-xl font-bold text-fuchsia-600 "/>  11.01% </span></p>
          </div>
          <div className="bg-teal-100 p-6 rounded-xl shadow-md">
            <TfiThumbUp className="text-6xl font-bold text-teal-200 "/>
            <h2 className="text-xl  mb-2 text-gray-500 mt-5">
              Complete Tasks
            </h2>

            <p className="flex justify-between text-4xl font-bold text-teal-500"> 8 <span className="flex items-center bg-teal-200 text-teal-500 px-2 py-0 rounded-lg text-sm">
                 <RxArrowUp className="text-xl font-bold text-teal-600 "/>  11.01% </span></p>
          </div>
        </div>
        
      </div>
        <EmployeData />
      </div>
     
    </>
  );
}