"use client";

export default function SettingsPage() {
    const webhookUrl = "http://YOUR_DOMAIN/api/webhooks/whatsapp";

    return (
        <div className="py-10 bg-gray-50 min-h-screen">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="md:flex md:items-center md:justify-between mb-8">
                    <div className="min-w-0 flex-1">
                        <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
                            Settings
                        </h1>
                    </div>
                </div>

                <div className="space-y-8">
                    {/* Webhook Configuration Section */}
                    <div className="bg-white shadow sm:rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <h3 className="text-base font-semibold leading-6 text-gray-900">WhatsApp Webhook</h3>
                            <div className="mt-2 max-w-xl text-sm text-gray-500">
                                <p>Use this URL in your Twilio WhatsApp sandbox or production configuration.</p>
                            </div>
                            <div className="mt-5 flex items-center gap-x-3">
                                <code className="block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 bg-gray-50 sm:text-sm sm:leading-6">
                                    {webhookUrl}
                                </code>
                                <button
                                    type="button"
                                    onClick={() => navigator.clipboard.writeText(webhookUrl)}
                                    className="rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition"
                                >
                                    Copy
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Integration Status Section */}
                    <div className="bg-white shadow sm:rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <h3 className="text-base font-semibold leading-6 text-gray-900">Integration Configuration</h3>
                            <div className="mt-2 max-w-xl text-sm text-gray-500">
                                <p>Ensure these environment variables are set in your <code className="bg-gray-100 px-1 rounded">.env</code> file.</p>
                            </div>
                            <div className="mt-6 border-t border-gray-100">
                                <dl className="divide-y divide-gray-100">
                                    <div className="px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                                        <dt className="text-sm font-medium leading-6 text-gray-900">Twilio Account SID</dt>
                                        <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">
                                            {process.env.TWILIO_ACCOUNT_SID ? '✅ Configured' : '❌ Not Set'}
                                        </dd>
                                    </div>
                                    <div className="px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                                        <dt className="text-sm font-medium leading-6 text-gray-900">Twilio Auth Token</dt>
                                        <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">
                                            {process.env.TWILIO_AUTH_TOKEN ? '✅ Configured' : '❌ Not Set'}
                                        </dd>
                                    </div>
                                    <div className="px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                                        <dt className="text-sm font-medium leading-6 text-gray-900">Twilio WhatsApp Number</dt>
                                        <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">
                                            {process.env.TWILIO_WHATSAPP_NUMBER || '❌ Not Set'}
                                        </dd>
                                    </div>
                                    <div className="px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                                        <dt className="text-sm font-medium leading-6 text-gray-900">Discord Webhook</dt>
                                        <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">
                                            {process.env.DISCORD_WEBHOOK_URL && !process.env.DISCORD_WEBHOOK_URL.includes('...') ? '✅ Configured' : '❌ Not Set'}
                                        </dd>
                                    </div>
                                </dl>
                            </div>
                        </div>
                    </div>

                    {/* Quick Setup Guide */}
                    <div className="bg-white shadow sm:rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <h3 className="text-base font-semibold leading-6 text-gray-900">Quick Setup Guide</h3>
                            <div className="mt-4 space-y-4 text-sm text-gray-600">
                                <p>1. <strong>Twilio:</strong> Log in to Twilio, go to Messaging &gt; Try it Out &gt; WhatsApp Sandbox.</p>
                                <p>2. <strong>Webhook:</strong> Set the "When a message comes in" URL to your Whatify webhook URL (use a tool like <code className="bg-gray-100 px-1">ngrok</code> for local testing).</p>
                                <p>3. <strong>Discord:</strong> Go to Discord Channel Settings &gt; Integrations &gt; Webhooks to get your URL.</p>
                                <p>4. <strong>Test:</strong> Send a WhatsApp message to your Twilio number and watch the dashboard!</p>
                            </div>
                        </div>  
                    </div>
                </div>
            </div>
        </div>
    );
}
