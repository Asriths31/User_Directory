import Table from "./Table";
import { useState } from "react";


function Home(){
    const [searchTerm, setSearchTerm] = useState("");

    return(
        <div className="home-cont">
            <div className="search-cont">
                <h1>User Directory Dashboard</h1>
                <input 
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
            </div>
            <div className="table-cont">
                <Table searchTerm={searchTerm} />
            </div>
        </div>
    )
}

export default Home