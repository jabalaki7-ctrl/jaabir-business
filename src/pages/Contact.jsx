import React from "react";

function Contact() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold text-center text-slate-900 dark:text-white mb-12">Contact Us</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-xl font-bold text-green-900 dark:text-white mb-6">Send Us A Message</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Full Name" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="email" placeholder="Email Address" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="Subject" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <textarea placeholder="Message" rows="4" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl cursor-pointer transition">Submit Message</button>
          </form>
        </div>

        <div className="bg-slate-900 text-slate-100 p-8 rounded-2xl flex flex-col justify-between shadow-lg">
          <div className="space-y-6">
            <h2 className="text-xl font-bold border-b border-slate-800 pb-3">Company Information</h2>
            <p className="flex items-center gap-3">📍 <span className="text-slate-300">KM4 Street, Mogadishu, Somalia</span></p>
            <p className="flex items-center gap-3">📞 <span className="text-slate-300">+252 61 9855943</span></p>
            <p className="flex items-center gap-3">✉️ <span className="text-slate-300">info@jabalaki7@gmail.com</span></p>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-800">
            <h3 className="text-md font-semibold text-white mb-2">⏱️ Working Hours</h3>
            <p className="text-sm text-slate-400">Saturday - Thursday: 8:00 AM - 5:00 PM</p>
            <p className="text-sm text-slate-500">Friday: Closed</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;