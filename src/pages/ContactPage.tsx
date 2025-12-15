import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/Button';
export function ContactPage() {
  return <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4">GET IN TOUCH</h1>
            <p className="text-gray-600">
              We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-black mt-1" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">hello@rexclothing.com</p>
                      <p className="text-gray-600">support@rexclothing.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-black mt-1" />
                    <div>
                      <p className="font-medium">Office</p>
                      <p className="text-gray-600">123 Fashion District</p>
                      <p className="text-gray-600">New York, NY 10012</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-black mt-1" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Mon-Fri, 9am-6pm EST
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-black text-white p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-4">FAQ</h3>
                <p className="text-gray-400 mb-4">
                  Have a question about shipping or returns? Check our FAQ
                  section for quick answers.
                </p>
                <button className="text-white underline hover:text-gray-300">
                  Visit Help Center
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium">
                    First Name
                  </label>
                  <input type="text" id="firstName" className="w-full p-3 border border-gray-200 focus:border-black focus:outline-none transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium">
                    Last Name
                  </label>
                  <input type="text" id="lastName" className="w-full p-3 border border-gray-200 focus:border-black focus:outline-none transition-colors" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input type="email" id="email" className="w-full p-3 border border-gray-200 focus:border-black focus:outline-none transition-colors" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <select id="subject" className="w-full p-3 border border-gray-200 focus:border-black focus:outline-none transition-colors bg-white">
                  <option>General Inquiry</option>
                  <option>Order Status</option>
                  <option>Returns & Exchanges</option>
                  <option>Wholesale</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <textarea id="message" rows={6} className="w-full p-3 border border-gray-200 focus:border-black focus:outline-none transition-colors resize-none" placeholder="How can we help you?" />
              </div>

              <Button type="submit" fullWidth size="lg">
                Send Message
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>;
}