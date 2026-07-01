import React from 'react';

export default function Footer() {
  return (
    <div className="bg-wise-dark text-white mt-12 p-8 rounded-t-3xl">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h4 className="font-bold text-lg mb-3">About</h4>
          <p className="mb-1 opacity-80 hover:opacity-100 cursor-pointer">Our Story</p>
          <p className="mb-1 opacity-80 hover:opacity-100 cursor-pointer">Careers</p>
          <p className="opacity-80 hover:opacity-100 cursor-pointer">Security & privacy</p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-3">Contacts</h4>
          <p className="mb-1 opacity-80 hover:opacity-100 cursor-pointer">Contacts</p>
          <p className="mb-1 opacity-80 hover:opacity-100 cursor-pointer">Social media</p>
          <p className="opacity-80 hover:opacity-100 cursor-pointer">Email</p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-3">Help</h4>
          <p className="mb-1 opacity-80 hover:opacity-100 cursor-pointer">Policies</p>
          <p className="mb-1 opacity-80 hover:opacity-100 cursor-pointer">Refunds</p>
          <p className="opacity-80 hover:opacity-100 cursor-pointer">Emergency No</p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-3">Partnership</h4>
          <p className="mb-1 opacity-80 hover:opacity-100 cursor-pointer">Join Us</p>
          <p className="opacity-80 hover:opacity-100 cursor-pointer">Requirements</p>
        </div>
      </div>
    </div>
  );
}