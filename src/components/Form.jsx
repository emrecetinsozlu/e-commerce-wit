import React, {useEffect, useState} from 'react'

import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { incrementCounter, decrementCounter } from '../redux/client/client.actions';
import axios from 'axios';
import { toast } from 'react-toastify';
import { login } from '../redux/client/client.thunks';

function Form({mode}) {

 const  {register, formState: {errors},watch,reset,handleSubmit, formState : {isSubmitting}} = useForm({mode:'onChange'},  {defaultValues:{
    role:''
 }});
 const [roles,setRoles]=useState([]);
 const dispatch = useDispatch();
 const counter = useSelector(state => state.client.counter);

// tanstack query ile değiştirilecek
 useEffect(() => {
    //Fetch roles from API
    const fetchRoles = async () => {
      try {
        const response = await fetch('https://workintech-fe-ecommerce.onrender.com/roles');
        const data = await response.json();
        setRoles(data); 
        reset({role:'customer'});
      } catch (error) {
        console.error('Error fetching roles:', error);
      }
    };

    fetchRoles();
  }, []);



 const password = watch('password');
 const role = watch('role');
 

 const onSubmit = async (data) => {

  if(mode === 'register'){
    try {
      const response = await axios.post('https://workintech-fe-ecommerce.onrender.com/signup', data);
      console.log('response',response);
      if(response.status === 200){
        toast.success('User created successfully');
      }
    } catch (error) {
      console.error('Error submitting data:', error);
      toast.error('User created failed');
    }
  } else {
    try {
      console.log('data',data);
      dispatch(login(data));
      toast.success('User logged in successfully');
    } catch (error) {
      console.error('Error submitting data:', error);
      toast.error('User logged in failed');
     
    }
  }

 }



  return (
    <>
    <h1>Counter: {counter}</h1>

    <form onSubmit={handleSubmit(onSubmit)}>
        <select {...register('role')}>
            {roles.map((role)=><option id={role.id}>{role.name}</option>)}
        </select>
        {
          mode === 'register' && (
            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-900">Name</label>
              <input
                className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-zinc-500"
                placeholder="username"
                {...register("name", { required: "Name is required", minLength: {value:3,message:'3 den az olamaz'}})}
              />
              {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
            </div>
          )
        }
    
        <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-900">Email</label>
              <input
                className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-zinc-500"
                placeholder="email"
                type='email'
                {...register("email", { required: "Email is required", minLength: {value:3,message:'3 den az olamaz'}})}
              />
              {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
        </div>
 
        

  
        <div className="space-y-1">
          <label className="text-sm font-medium text-zinc-900">Password</label>
          <input
            className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-zinc-500"
            type="password"
            {...register("password", {
              required: "Password is required",
              /*
              minLength: { value: 8, message: "Min 8 chars" },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
                message:
                  "Must include uppercase, lowercase, number and special character",
              },
              */
            })}
          />
          {errors.password && (
            <p className="text-xs text-red-600">{errors.password.message}</p>
          )}
        </div>

            {/* Confirm Password */}

        {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-900">
                Confirm Password
              </label>
              <input
                className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-zinc-500"
                type="password"
                {...register("confirmPassword", {
                  minLength: { value: 8, message: "Min 8 chars" },
                  required: "Confirm password is required",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />
                {errors.confirmPassword && (
                  <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>
                )}
              </div>
        )}    



        <button type="submit" className="mt-4 w-full rounded-xl bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2" disabled={isSubmitting}>
        {isSubmitting  
            ?(mode === 'register' ? 'Submitting' : 'Logging in...')
            :(mode === 'register' ? 'Register' : 'Login')
        }
        </button>
    </form>
        <button className="mt-4 w-full rounded-xl bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2" onClick={() => dispatch(incrementCounter())}>Increment</button>
        <button className="mt-4 w-full rounded-xl bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2" onClick={() => dispatch(decrementCounter())}>Decrement</button>
   
   
    </>
  )
}

export default Form
