import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {

  const [message, setMesage] = useState("");

  const [data, setData] = useState([]);

  const [searchData, setSearchData] = useState("");

  const weFilter = data?.filter(ty => ty.officeNumber.toString().toLowerCase().includes(searchData.toLowerCase()) || ty.name.toLowerCase().includes(searchData.toLowerCase()))

  useEffect(() => {
    theData();
  }, [message]);

  async function theData() {
    try {
      const response = await axios.get("http://localhost:8080/api/offices/all");

      if (response.data === "No Office available") {
        setData([]);
      } else {

        setData(response.data);
      }


    } catch (error) {
      setMesage(`${error.message}`);
    }
  };

  async function deleteOffice(officeNumber) {
    try {
      const del = await axios.delete(`http://localhost:8080/api/offices/delete/${officeNumber}`);
      setMesage("deleted");
    } catch (error) {
      setMesage(`is not deleted ${error}`);
    }
  }

  return (
    <div>

      <input onChange={(e) => setSearchData(e.target.value)} value={searchData} />
      <div>

      </div>
      <p>{message}</p>

      <table>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>office Number</th>
          <th>DELETE AND UPDATE</th>
        </tr>
        {weFilter?.map((ty) => (
          <tr>
            <td>{ty.id}</td>
            <td>{ty.name}</td>
            <td>{ty.officeNumber}</td>
            <td>
              <button onClick={() => deleteOffice(ty.officeNumber)}>Delete</button>
              <button>Update</button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  )
}

export default App