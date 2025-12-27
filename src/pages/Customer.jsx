import React, { useEffect, useState } from "react";
import { fetchCustomers } from "../api/httpClients";

const CustomerPage = () => {
  const [customerList, setCustomerList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const response = await fetchCustomers();
        setCustomerList(response.data);
      } catch (error) {
        setErrorMsg("Unable to fetch customer data");
      } finally {
        setIsLoading(false);
      }
    };

    loadCustomers();
  }, []);

  if (isLoading) return <p>Loading data...</p>;
  if (errorMsg) return <p style={{ color: "red" }}>{errorMsg}</p>;

  return (
    <div>
      <h2>Customer Details</h2>
      <ul>
        {customerList.map((customer) => (
          <li key={customer.id}>
            {customer.name} ({customer.email})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CustomerPage;
