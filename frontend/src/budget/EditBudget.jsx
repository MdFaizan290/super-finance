import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './AddBudget.css'
// import { BASE_URL } from '../components/BackendUrl';
import api from "../components/tokenCheck";
import { ExpenseContext } from '../components/ContextProvider';

function EditBudget() {
    const { budget, fetchBudget } = useContext(ExpenseContext);
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();
    // const ApiUrl = `${BASE_URL}/api/budgets`;
    const handleCategory = (e) => {
        setCategory(e.target.value);
    }
    const handleAmount = (e) => {
        setAmount(e.target.value);
    }
    // const fetchBudget = async () => {
    //     const token = localStorage.getItem("token");
    //     if (!token) {
    //         return;
    //     }
    //     const budget = await api.get(`/api/budgets/${id}`);
    //     setCategory(budget.data.category);
    //     setAmount(budget.data.amount);
    // }


    useEffect(() => {
        fetchBudget();
        setCategory(budget.category);
        setAmount(budget.amount);
    }, [])

    const updateBudget = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            return;
        }
        const updatedBdg = await api.put(`/api/budgets/${id}`,
            {
                category,
                amount
            }
        );
        navigate("/budgets/list");
    }

    return (
        <div className='mb-5'>
            {/* <h1 className='text-center mt-5 mb-5'>Edit Budget</h1> */}
            <div className="card budget-form  mt-4" >
                <div className="card-body form-body">
                    <h3 className="fs-3 mb-5">Edit Your Budget</h3>
                    <input id="inp" placeholder="Category" value={category} onChange={handleCategory} />
                    <input id="inp" placeholder="Amount" type="number" value={amount} onChange={handleAmount} />
                    {/* <Link to={"/budgets/list"}></Link> */}
                    <button className="btn btn-success add-budget-btn" onClick={updateBudget}>Update</button>
                </div>
            </div>
        </div>
    );
}


export default EditBudget;