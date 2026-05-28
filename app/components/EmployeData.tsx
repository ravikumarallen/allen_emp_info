 
import { useEffect, useState } from "react";
interface Employee {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    email: string;
    phone: string;
    address?: {
        country: string;
    };
}

function EmployeData() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [allEmployees, setAllEmployees] = useState<Employee[]>([]);

    useEffect(() => {
        const fetchEmployees = async () => {
            const response = await fetch('https://dummyjson.com/users');
            const data = await response.json();
            setEmployees(data.users || []); 
              setAllEmployees(data.users || []);
        };

        fetchEmployees();           
    }, []);

    return (
        <>    
           
            <div className="px-10 bg-gray-100 container mx-auto">
                <div className="flex justify-end mb-4">
                    <form className="mt-4 max-w-xs" role="search" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-md bg-white dark:bg-neutral-800 outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-blue-600">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.904 192.904" className="size-4 fill-slate-400" aria-hidden="true">
                                <path d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z"></path>
                            </svg>
                            <label className="sr-only">Search by ID</label>
                          <input 
                            type="search" 
                            id="search" 
                            placeholder="Search by ID..." 
                            onChange={(e) => {
                                const searchId = e.target.value;

                                if (searchId) {
                                    const filteredEmployees = allEmployees.filter(
                                        emp => emp.id.toString() === searchId
                                    );

                                    setEmployees(filteredEmployees);
                                } else {
                                    setEmployees(allEmployees);
                                }
                            }}
                            className="text-sm text-slate-900 dark:text-slate-50 w-full outline-none" 
                        />
                        </div>   </form>
                </div>   <div className="relative overflow-x-auto shadow-xs rounded-base border border-default w-full mb-10">
                    <table className="w-full text-sm text-left rtl:text-right text-body">
                        <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium bg-sky-600 text-white">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-medium">Emp id</th>
                                <th scope="col" className="px-6 py-3 font-medium">FirstName</th>
                                <th scope="col" className="px-6 py-3 font-medium">LastName</th>
                                <th scope="col" className="px-6 py-3 font-medium">Age</th>
                                <th scope="col" className="px-6 py-3 font-medium">Email</th>
                                <th scope="col" className="px-6 py-3 font-medium">Phone</th>
                                <th scope="col" className="px-6 py-3 font-medium">State</th>
                                <th scope="col" className="px-6 py-3 font-medium">City</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map((employee: any, index: number) => (
                                <tr key={employee.id} className={`border-b border-default hover:bg-neutral-secondary-medium ${index % 2 === 0 ? 'bg-gray-100' : 'bg-gray-200'}`}>
                                    <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">{employee.id}</th>
                                    <td className="px-6 py-4">{employee.firstName}</td>
                                    <td className="px-6 py-4">{employee.lastName}</td>
                                    <td className="px-6 py-4">{employee.age}</td>
                                    <td className="px-6 py-4">{employee.email}</td>
                                    <td className="px-6 py-4">{employee.phone}</td>
                                    <td className="px-6 py-4">{employee.address?.state || 'N/A'}</td>
                                    <td className="px-6 py-4">{employee.address?.city || 'N/A'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </div>
            </div>
        </>
    )
}

export default EmployeData
