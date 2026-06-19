import React from "react";

interface NewVisitorEmailProps {
  visitorName?: string;
  email?: string;
  contact?: string;
}

const NewVisitorEmail = ({
  visitorName = "John Doe",
  email = "john.doe@example.com",
  contact = "+91 98765 43210",
}: NewVisitorEmailProps) => {
  const contactDetails = [
    {
      label: "Email",
      value: email,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5z" />
        </svg>
      ),
    },
    {
      label: "Contact",
      value: contact,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M6.62 10.79a15.09 15.09 0 006.59 6.59l2.2-2.2a1.49 1.49 0 011.53-.36 11.36 11.36 0 003.56.57A1.5 1.5 0 0122 16.89V20.5A1.5 1.5 0 0120.5 22C10.28 22 2 13.72 2 3.5A1.5 1.5 0 013.5 2H7.1a1.5 1.5 0 011.49 1.28c.11 1.22.3 2.42.58 3.58a1.5 1.5 0 01-.37 1.53l-2.18 2.4z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
        {/* Header */}
        <div className="border-b border-gray-200 px-8 py-8">
          <div className="flex flex-col items-center">
            <img
              src="/logo_page.png"
              alt="Indiana Marketplace"
              width={230}
              height={80}
              className="block"
            />

            <p className="-mt-2 text-xs font-semibold uppercase tracking-[0.35em] text-gray-500">
              Exhibit
              <span className="mx-2 text-gray-300">•</span>
              Connect
              <span className="mx-2 text-gray-300">•</span>
              Trade
              <span className="mx-2 text-gray-300">•</span>
              Grow
            </p>
          </div>

          <div className="mt-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900">New Visitor!</h1>

            <p className="mt-2 text-lg text-gray-500">
              Someone has visited your business stall.
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-px w-24 bg-gray-200" />
            <div className="h-2 w-2 rounded-full bg-gray-500" />
            <div className="h-px w-24 bg-gray-200" />
          </div>
        </div>

        {/* Body */}
        <div className="px-8 py-10">
          <p className="text-center text-xl leading-9 text-gray-700">
            <span className="font-bold text-gray-900">{visitorName}</span> has
            visited your business stall.
          </p>

          {/* Contact Card */}
          <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6">
            {contactDetails.map((item, index) => (
              <div
                key={item.label}
                className={`flex items-center gap-5 ${
                  index !== 0 ? "mt-8" : ""
                }`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-800">
                  {item.icon}
                </div>

                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
                    {item.label}
                  </p>

                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="mt-10 space-y-6 text-lg leading-8 text-gray-700">
            <p>
              You can now contact this visitor for follow-up or future marketing
              opportunities.
            </p>

            <hr className="border-gray-200" />

            <p>
              Log in to your dashboard to view complete visitor details and
              manage all enquiries.
            </p>

            <p>
              Prompt follow-ups help build trust, increase engagement, and
              convert visitors into valuable business customers.
            </p>

            <hr className="border-gray-200" />
          </div>

          {/* Footer */}
          <div className="mt-12 border-t border-gray-200 pt-8 text-center">
            <p className="text-gray-700">Thank you for using our platform.</p>

            <p className="mt-8 text-xl font-bold text-gray-900">
              Indiana Marketplace Team
            </p>

            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-gray-500">
              Connecting Businesses • Creating Opportunities
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewVisitorEmail;
