import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowDown } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa";




function Table({ searchTerm }){

    const [userData, setUserData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [sort, setSort] = useState({ key: null, direction: null });
    const navigate = useNavigate();

    const fetchData = async() => {
        const result = await axios.get("https://jsonplaceholder.typicode.com/users")
        setUserData(result.data);
        setFilteredData(result.data);
    }


    const handleSort = (key,direction) => {
        if(sort.key===key&&sort.direction===direction){
             setSort({key:null,direction:null})
            return
            }
        setSort({ key, direction });
    }

    console.log({sort})

    const handleRowClick = (userId) => {
        navigate(`/user/${userId}`);
    }


    
    useEffect(() => {
        const loadData = async() => {
            setIsDataLoading(true)
            await fetchData()
            setIsDataLoading(false)
        }
        loadData()
    }, [])

    useEffect(() => {
        let filtered = userData.filter(user => 
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        if (sort.key) {
            filtered.sort((a, b) => {
                let aValue = a[sort.key];
                let bValue = b[sort.key];

                // Handle nested properties (e.g., company.name)
                if (sort.key === 'company') {
                    aValue = a.company.name;
                    bValue = b.company.name;
                }

                if (aValue < bValue) {
                    return sort.direction === 'asc' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sort.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        
        setFilteredData(filtered);
    }, [searchTerm, userData, sort])

    return(
        <div className="table-wrapper">
            {isDataLoading && <div className="loading">Loading users...</div>}
            {!isDataLoading && filteredData.length === 0 && <div className="no-data">No users found</div>}
            {!isDataLoading && filteredData.length > 0 && (
                <table className="users-table">
                    <thead>
                        <tr>
                            <th className="sortable">
                                <p>
                                    Name 
                                    <span 
                                    className={`sort-arr ${sort.direction==="asc"&&sort.key==="name"&&"arrow-active"}`}
                                    onClick={() => handleSort('name','asc')}
                                    
                                    >
                                        <FaArrowDown />
                                    </span>
                                    <span 
                                    className={`sort-arr ${sort.direction==="desc"&&sort.key==="name"&&"arrow-active"}`}
                                    onClick={() => handleSort('name','desc')}
                                    ><FaArrowUp/></span></p> 
                            </th>
                            <th  className="sortable">
                                <p>Email</p> 
                            </th>
                            <th>
                                <p>Phone</p>
                            </th>
                            <th className="sortable">
                                <p>Company
                                     <span 
                                    className={`sort-arr ${sort.direction==="asc"&&sort.key==="company"&&"arrow-active"}`}
                                    onClick={() => handleSort('company','asc')}
                                    
                                    >
                                        <FaArrowDown />
                                    </span>
                                    <span 
                                    className={`sort-arr ${sort.direction==="desc"&&sort.key==="company"&&"arrow-active"}`}
                                    onClick={() => handleSort('company','desc')}
                                    ><FaArrowUp/></span>
                                    </p> 
                            </th>
                        </tr>   
                    </thead>
                    <tbody>
                        {filteredData?.map(user => (
                            <tr key={user.id} onClick={() => handleRowClick(user.id)} className="table-row">
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.company.name}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
        
    )

}

export default Table;