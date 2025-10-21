import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('newsletter_subscriptions')
        .insert([{ email }]);

      if (error) {
        if (error.code === '23505') {
          setErrorMessage('This email is already subscribed!');
        } else {
          setErrorMessage('Something went wrong. Please try again.');
        }
        setStatus('error');
      } else {
        setStatus('success');
        setEmail('');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (err) {
      setErrorMessage('Unable to subscribe. Please try again later.');
      setStatus('error');
    }
  };

  return (
    <section className="bg-gradient-to-br from-[#5ED9EB] to-[#4EC4D5] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white bg-opacity-20 rounded-full mb-4">
            <Mail className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            The BrainWave
          </h2>
          <p className="text-xl text-white text-opacity-90 max-w-2xl mx-auto">
            Get monthly system and process hacks, insights, and proven strategies to systemize your business and work smarter, not harder.
          </p>
        </div>

        {status === 'success' ? (
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6 text-center">
            <CheckCircle className="h-12 w-12 text-white mx-auto mb-3" />
            <p className="text-white text-lg font-semibold">
              Success! You're subscribed to our newsletter.
            </p>
            <p className="text-white text-opacity-90 mt-2">
              Check your inbox for the next edition of The BrainWave.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                disabled={status === 'loading'}
                className="flex-1 px-6 py-4 rounded-lg border-2 border-white border-opacity-30 bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-white focus:bg-opacity-30 transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-8 py-4 bg-white text-[#5ED9EB] font-semibold rounded-lg hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
              </button>
            </div>
            {status === 'error' && (
              <p className="mt-3 text-white text-center bg-red-500 bg-opacity-80 rounded-lg py-2 px-4">
                {errorMessage}
              </p>
            )}
            <p className="mt-4 text-white text-opacity-80 text-sm text-center">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
