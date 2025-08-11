import React from 'react';
import { Link } from 'react-router-dom';
import Login from './login';
import { useForm } from 'react-hook-form';

function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const onSubmit = (data) => console.log(data);
  return (
    <div className="modal modal-open flex items-center justify-center">
      <div className="modal-box w-[600px] relative">
        <form onSubmit={handleSubmit(onSubmit)} method="dialog">
          {/* Close button */}
          <Link
            to="/"
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </Link>
        
        <h3 className="font-bold text-lg">Signup</h3>

        {/* Name */}
        <div className="mt-4 space-y-2">
          <span>Name</span>
          <input
            type="text"
            placeholder="Enter your Full Name"
            className="w-full px-3 py-1 border rounded-md outline-none"
            {...register("name", { required: true })}
          />
          <br />
            {errors.name && <span className='text-red-500'>This field is required</span>}
        </div>

        {/* Email */}
        <div className="mt-4 space-y-2">
          <span>Email</span>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-1 border rounded-md outline-none"
            {...register("email", { required: true })}

          />
          <br />
            {errors.email && <span className='text-red-500'>This field is required</span>}
        </div>

        {/* Password */}
        <div className="mt-4 space-y-2">
          <span>Password</span>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-3 py-1 border rounded-md outline-none"
            {...register("password", { required: true })}
          />
          <br />
            {errors.password && <span className='text-red-500'>This field is required</span>}
        </div>

        {/* Actions */}
        <div className="flex justify-between mt-6 items-center">
          <button className="bg-pink-500 text-white hover:bg-pink-800 duration-200 text-xl border rounded-md px-4 py-2">
            Signup
          </button>
          <p className='text-xl'>
            Already have an account?{' '}
            <button className="underline text-blue-500"
                onClick={()=>
                   document.getElementById("my_modal_3").showModal()
                }
            >
              Login
            </button>
            <Login></Login>
          </p>
        
        </div>
        </form>
      </div>
      
    </div>
  );
}

export default SignUp;
