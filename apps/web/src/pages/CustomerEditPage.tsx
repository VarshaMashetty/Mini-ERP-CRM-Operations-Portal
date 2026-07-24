import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export const CustomerEditPage: React.FC = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form,setForm] = useState<any>({
    name:'',
    mobile:'',
    email:'',
    businessName:'',
    gstNumber:'',
    address:'',
    type:'',
    status:''
  });


  useEffect(()=>{

    const loadCustomer = async()=>{

      const res = await api.get(`/api/customers/${id}`);

      setForm(res.data);

    };

    loadCustomer();

  },[id]);



  const handleSubmit = async(e:React.FormEvent)=>{

    e.preventDefault();

    await api.patch(`/api/customers/${id}`,form);

    navigate(`/customers/${id}`);

  };



  return (

    <div className="max-w-xl mx-auto bg-white p-6">

      <h1 className="text-xl font-bold mb-5">
        Edit Customer
      </h1>


      <form onSubmit={handleSubmit} className="space-y-4">


        <input
        className="border p-2 w-full"
        value={form.name}
        onChange={e=>setForm({...form,name:e.target.value})}
        placeholder="Name"
        />


        <input
        className="border p-2 w-full"
        value={form.mobile}
        onChange={e=>setForm({...form,mobile:e.target.value})}
        placeholder="Mobile"
        />


        <input
        className="border p-2 w-full"
        value={form.email}
        onChange={e=>setForm({...form,email:e.target.value})}
        placeholder="Email"
        />


        <input
        className="border p-2 w-full"
        value={form.businessName}
        onChange={e=>setForm({...form,businessName:e.target.value})}
        placeholder="Business Name"
        />


        <input
        className="border p-2 w-full"
        value={form.address}
        onChange={e=>setForm({...form,address:e.target.value})}
        placeholder="Address"
        />


        <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update Customer
        </button>


      </form>

    </div>

  );

};