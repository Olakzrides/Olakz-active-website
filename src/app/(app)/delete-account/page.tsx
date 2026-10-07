"use client";
import { ResponsiveWrapper } from "@/components/atoms/ResponsiveWrapper";
import { MainContainer } from "@/components/template/MainContainer";
import Link from "next/link";
import { AlertTriangle, Smartphone, Mail, Clock, Shield, Info } from "lucide-react";

export default function DeleteAccount() {
  return (
    <MainContainer>
      {/* Header Section */}
      <div className="bg-gradient-to-br from-[#001B3B] to-[#003875] py-16 lg:py-24">
        <ResponsiveWrapper>
          <div className="text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="bg-red-500/20 p-4 rounded-full">
                <AlertTriangle className="w-12 h-12 text-red-300" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold font-Nunito mb-4">
              Delete Your Account
            </h1>
            <p className="text-lg lg:text-xl text-gray-200 max-w-3xl mx-auto">
              We're sorry to see you go. Learn how to permanently delete your Olakz account and what happens to your data.
            </p>
          </div>
        </ResponsiveWrapper>
      </div>

      {/* Main Content */}
      <ResponsiveWrapper className="py-12 lg:py-20">
        <div className="max-w-4xl mx-auto">
          
          {/* Important Information Box */}
          <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 rounded-r-lg">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-red-500 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-xl font-bold text-red-900 mb-2">
                  Important: This Action Cannot Be Undone
                </h2>
                <p className="text-red-800">
                  Once your account is deleted, all your data will be permanently removed. This includes:
                </p>
                <ul className="list-disc list-inside mt-2 text-red-800 space-y-1">
                  <li>Your profile information and account details</li>
                  <li>Trip and order history</li>
                  <li>Wallet balance and transaction records</li>
                  <li>Saved payment methods and addresses</li>
                  <li>Earned rewards and referral bonuses</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Deletion Methods */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 font-Nunito">
              How to Delete Your Account
            </h2>
            <p className="text-gray-700 mb-8">
              You can delete your Olakz account using either of the following methods:
            </p>

            {/* Method 1: In-App */}
            <div className="bg-white border-2 border-[#005AC5] rounded-lg p-6 mb-6 shadow-md">
              <div className="flex items-start mb-4">
                <div className="bg-[#005AC5] p-3 rounded-full mr-4">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Method 1: Delete In-App (Recommended)
                  </h3>
                  <p className="text-gray-600 mb-4">
                    The fastest way to delete your account directly from your mobile device.
                  </p>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-gray-900 mb-3">Step-by-Step Instructions:</h4>
                <ol className="space-y-3">
                  <li className="flex items-start">
                    <span className="bg-[#005AC5] text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                      1
                    </span>
                    <span className="text-gray-700">Open the <strong>Olakz Rides</strong> app on your phone</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-[#005AC5] text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                      2
                    </span>
                    <span className="text-gray-700">Tap on the <strong>Profile</strong> tab at the bottom right of the screen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-[#005AC5] text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                      3
                    </span>
                    <span className="text-gray-700">Scroll down to the bottom of the screen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-[#005AC5] text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                      4
                    </span>
                    <span className="text-gray-700">Tap the <strong>"Delete Account"</strong> button (shown in gray at the bottom)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-[#005AC5] text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                      5
                    </span>
                    <span className="text-gray-700">Confirm your decision when prompted</span>
                  </li>
                </ol>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r">
                <div className="flex items-start">
                  <Info className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-blue-800 text-sm">
                    <strong>Note:</strong> Make sure you're logged in to the account you want to delete before following these steps.
                  </p>
                </div>
              </div>
            </div>

            {/* Method 2: Email */}
            <div className="bg-white border-2 border-gray-300 rounded-lg p-6 shadow-md">
              <div className="flex items-start mb-4">
                <div className="bg-gray-700 p-3 rounded-full mr-4">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Method 2: Email Request
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Can't access the app? Send us an email and we'll delete your account for you.
                  </p>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-gray-900 mb-3">Email Details:</h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-gray-600">Send to:</span>
                    <a 
                      href="mailto:contacts@OlakzRides.com?subject=Account%20Deletion%20Request"
                      className="block text-[#005AC5] font-semibold text-lg hover:underline"
                    >
                      contacts@OlakzRides.com
                    </a>
                  </div>
                  <div>
                    <span className="text-gray-600">Subject line:</span>
                    <span className="block text-gray-900 font-semibold">Account Deletion Request</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Include in your email:</span>
                    <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                      <li>Your registered email address or phone number</li>
                      <li>Your full name as it appears on your account</li>
                      <li>Reason for deletion (optional)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r">
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-green-800 text-sm">
                    <strong>Response Time:</strong> We will process your request within 48 hours and send you a confirmation email.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* What Happens After Deletion */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 font-Nunito">
              What Happens After Deletion?
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-start bg-gray-50 p-4 rounded-lg">
                <Clock className="w-6 h-6 text-[#005AC5] mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Processing Time</h4>
                  <p className="text-gray-700">
                    Your account will be deactivated immediately. Complete data deletion typically occurs within <strong>90 days</strong> for riders and order recipients.
                  </p>
                </div>
              </div>

              <div className="flex items-start bg-gray-50 p-4 rounded-lg">
                <Shield className="w-6 h-6 text-[#005AC5] mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Data Retention Exceptions</h4>
                  <p className="text-gray-700">
                    Some data may be retained longer where necessary for:
                  </p>
                  <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                    <li>Safety and security purposes</li>
                    <li>Fraud prevention and detection</li>
                    <li>Legal compliance and regulatory requirements</li>
                    <li>Resolving disputes or unresolved claims</li>
                    <li>Tax and financial record-keeping (up to 7 years)</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start bg-gray-50 p-4 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Outstanding Issues</h4>
                  <p className="text-gray-700">
                    Before deleting your account, please ensure:
                  </p>
                  <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                    <li>All outstanding payments are settled</li>
                    <li>Your wallet balance is withdrawn or transferred</li>
                    <li>Any pending trips or orders are completed</li>
                    <li>Open disputes or support tickets are resolved</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Alternatives to Deletion */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 font-Nunito">
              Not Sure About Deleting?
            </h2>
            <p className="text-gray-700 mb-4">
              If you're concerned about privacy or want to take a break, consider these alternatives:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-[#005AC5] mr-2">•</span>
                <span><strong>Log out:</strong> Simply log out of the app to stop using the service temporarily</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#005AC5] mr-2">•</span>
                <span><strong>Update privacy settings:</strong> Control what data you share in your profile settings</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#005AC5] mr-2">•</span>
                <span><strong>Turn off notifications:</strong> Disable push notifications and marketing emails</span>
              </li>
            </ul>
          </div>

          {/* Need Help Section */}
          <div className="bg-gradient-to-br from-[#001B3B] to-[#003875] rounded-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4 font-Nunito">Need Help?</h2>
            <p className="text-gray-200 mb-6">
              If you have questions about account deletion or need assistance, our support team is here to help.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:contacts@OlakzRides.com"
                className="inline-block bg-white text-[#005AC5] font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Contact Support
              </a>
              <div className="text-sm text-gray-300">
                <Link href="/privacy-policy" className="hover:underline">
                  View Our Privacy Policy
                </Link>
                {" | "}
                <Link href="/faq" className="hover:underline">
                  FAQ
                </Link>
              </div>
            </div>
          </div>

        </div>
      </ResponsiveWrapper>
    </MainContainer>
  );
}
