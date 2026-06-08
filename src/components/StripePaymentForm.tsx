import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

interface StripePaymentFormProps {
  total: number;
  onSuccess: () => void;
}

const StripePaymentForm: React.FC<StripePaymentFormProps> = ({ total, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);

    // Simulate Stripe payment processing
    const cardElement = elements.getElement(CardElement);
    
    if (!cardElement) {
        setProcessing(false);
        return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (error) {
      setError(error.message || 'An error occurred');
      setProcessing(false);
    } else {
      console.log('[PaymentMethod]', paymentMethod);
      setSucceeded(true);
      setProcessing(false);
      // Simulate success delay for visual feedback
      setTimeout(() => {
        onSuccess();
      }, 2000);
    }
  };

  return (
    <div className="mt-8">
      <h2 className="font-playfair font-bold text-3xl mb-8">Payment</h2>
      <div className="bg-white p-6 rounded-card border border-hearth-warmth/20 shadow-sm transition-all duration-500">
        <p className="font-inter text-xs text-charcoal-comfort/60 mb-6 uppercase tracking-widest font-bold">
          Secure Payment — Test Mode
        </p>
        
        {succeeded ? (
            <div className="py-8 text-center animate-in zoom-in duration-500">
                <div className="w-16 h-16 bg-sage-whisper text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg">
                    ✓
                </div>
                <h3 className="font-playfair font-bold text-xl text-charcoal-comfort mb-2">Payment Authorized</h3>
                <p className="font-inter text-sm text-charcoal-comfort/60">Completing your order...</p>
            </div>
        ) : (
            <>
                <div className="mb-8">
                <label className="block font-nunito font-bold text-sm mb-4">Card Details</label>
                <div className="p-4 border border-charcoal-comfort/10 rounded-button bg-creamy-base/30">
                    <CardElement 
                    options={{
                        style: {
                        base: {
                            fontSize: '16px',
                            color: '#3D3D3D',
                            fontFamily: 'Inter, sans-serif',
                            '::placeholder': {
                            color: '#aab7c4',
                            },
                        },
                        invalid: {
                            color: '#C67C5B',
                        },
                        },
                    }}
                    />
                </div>
                {error && <div className="text-hearth-warmth text-sm mt-2 font-bold">{error}</div>}
                </div>

                <button 
                onClick={handleSubmit}
                disabled={!stripe || processing}
                className={`w-full bg-hearth-warmth text-white font-nunito font-bold py-4 rounded-button transition-all shadow-lg flex items-center justify-center gap-2 ${processing ? 'opacity-70 cursor-not-allowed' : 'hover:bg-hearth-warmth/90 hover:scale-[1.01]'}`}
                >
                {processing ? (
                    <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Processing...
                    </>
                ) : (
                    `Pay $${total.toFixed(2)}`
                )}
                </button>
                
                <p className="text-center mt-4 font-inter text-[10px] text-charcoal-comfort/40">
                Powered by Stripe. Test with card 4242...4242
                </p>
            </>
        )}
      </div>
    </div>
  );
};

export default StripePaymentForm;
