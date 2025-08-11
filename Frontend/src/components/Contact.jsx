import React from 'react';
import { Link } from 'react-router-dom';

function ContactUs() {
  
  return (
    <div className="modal modal-open flex items-center justify-center">
      <div className="modal-box w-[600px] relative">
        <form method="dialog">
          {/* Close button */}
          <Link
            to="/"
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </Link>
        
        <h3 className="font-bold text-lg">Contact Us</h3>

        {/* Name */}
        <div className="mt-4 space-y-2">
          <span className='text-xl'>Name</span>
          <input
            type="text"
            placeholder="Enter your Full Name"
            className="w-full px-3 py-1 border rounded-md outline-none"
            />
        </div>

        {/* Email */}
        <div className="mt-4 space-y-2">
          <span className='text-xl'>Email</span>
          <input
            type="email"
            placeholder="Enter your E-mail Address"
            className="w-full px-3 py-1 border rounded-md outline-none"
            />
        </div>

        {/* Message */}
        <div className="mt-4 space-y-2">
          <span className='text-xl'>Message</span><br />
          <textarea className="mt-2 textarea text-xl w-full border-black" placeholder="Type your message..."></textarea>
          
        </div>

        {/* Actions */}
        <div className="flex justify-between mt-6 items-center">
          <button className="bg-blue-400 text-white hover:bg-blue-800 duration-200 text-xl border rounded-md px-4 py-2">
            Submit
          </button>
        </div>
        </form>
      </div>
      
    </div>
  );
}

export default ContactUs;
