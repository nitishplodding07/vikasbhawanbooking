import toast from "react-hot-toast";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface RazorpayUserInfo {
  name: string;
  email: string;
  contact: string;
}

interface RazorpayOptions {
  amount: number; // in rupees
  description: string;
  userInfo: RazorpayUserInfo;
  onSuccess: (response: any) => void;
  onCancel?: () => void;
}

export const openRazorpay = ({
  amount,
  description,
  userInfo,
  onSuccess,
  onCancel,
}: RazorpayOptions) => {
  if (!window.Razorpay) {
    toast.error("Razorpay SDK not loaded. Please refresh the page.");
    return;
  }

  const options = {
    key: "rzp_test_PZi7pv7i9WixRf", // Test Key
    amount: amount * 100, // Amount in paise
    currency: "INR",
    name: "IAS-PCS Society",
    description: description,
    image: "", // Optional: Add logo URL
    handler: (response: any) => {
      onSuccess(response);
    },
    prefill: {
      name: userInfo.name,
      email: userInfo.email,
      contact: userInfo.contact,
    },
    theme: {
      color: "#0071BC",
    },
    modal: {
      ondismiss: () => {
        if (onCancel) {
          onCancel();
        } else {
          toast("Payment cancelled");
        }
      },
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};
