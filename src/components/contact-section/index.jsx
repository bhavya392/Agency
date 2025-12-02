import React, { useState, useEffect } from "react";
import CustomHeading from "../reusable/custom-heading";
import "./styles.scss";
import { supabase } from "../../supabase";
function ContactForm() {
  const [Name, setName] = useState("");
  const [Phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [Address, setAddress] = useState("");
  const [query, setQuery] = useState("");

  const [data, setData] = useState([]);
  const fetchData = async () => {
    const { data, error } = await supabase
      .from("customer_contacts")
      .select("*");
    if (error) console.log("eror from here", error);
    setData(data);
  };
useEffect(() => {

    fetchData();
  }, []);
  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data, error } = await supabase
        .from("customer_contacts")
        .insert([{ name: Name, phone: Phone, email, address: Address, query }])
        .select();
      if (error) console.log("eror from insert", error);
      else{
        fetchData();
        setName("");
        setPhone("");
        setEmail("");
        setAddress("");
        setQuery("");
      }
      
    } catch (error) {
      console.log("error--insert", error);
    }

    console.log("name is:", Name);
    console.log("name is:", Phone);
  };
  

  return (
    <div className="contact-form">
      <CustomHeading title="Contact Us" />
      <div className="row mt-4">
        <div className="col-md-6">
          <form onSubmit={onSubmit}>
            <input
              type="text"
              placeholder="your name here"
              value={Name}
              onChange={(text) => setName(text.target.value)}
            />
            <input
              type="text"
              placeholder="email here"
              value={email}
              onChange={(text) => setEmail(text.target.value)}
            />
            <input
              type="text"
              value={Phone}
              placeholder="phone number here"
              onChange={(text) => setPhone(text.target.value)}
            />
            <input
              type="text"
              value={Address}
              placeholder="address here"
              onChange={(text) => setAddress(text.target.value)}
            />
            <input
              type="text"
              placeholder="your query"
              value={query}
              onChange={(text) => setQuery(text.target.value)}
            />
            <button type="submyiy">submit form</button>
          </form>
        </div>
        <div className="col-md-4">
          <h5></h5>
          {data?.map((contact) => (
            <div className="card border p-3 mb-3" key={contact.id}>
              <p>Name: {contact.name}</p>
              <p>Phone: {contact.phone}</p>
              <p>Email: {contact.email}</p>
              <p>Address: {contact.address}</p>
              <p>query: {contact.query}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
