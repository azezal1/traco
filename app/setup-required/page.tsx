import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Database, Key, ExternalLink } from 'lucide-react';

export default function SetupRequiredPage() {
  return (
    <div className="min-h-screen animated-bg flex items-center justify-center p-4">
      <Card className="glass-strong border-white/20 max-w-2xl w-full">
        <CardHeader>
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-8 h-8 text-yellow-500" />
            <CardTitle className="text-2xl">Setup Required</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-gray-300">
            Traco needs to be configured before you can use it. Please follow these steps:
          </p>

          {/* Step 1: Supabase */}
          <div className="glass rounded-lg p-4 space-y-3">
            <div className="flex items-center space-x-2">
              <Database className="w-5 h-5 text-blue-500" />
              <h3 className="font-semibold text-lg">Step 1: Set up Supabase</h3>
            </div>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-300 ml-7">
              <li>
                Go to{' '}
                <a
                  href="https://supabase.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 inline-flex items-center"
                >
                  supabase.com
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>Create a new project (takes ~2 minutes)</li>
              <li>Go to Settings → API</li>
              <li>Copy your Project URL and anon public key</li>
              <li>
                Run the SQL schema from{' '}
                <code className="bg-black/30 px-2 py-1 rounded">lib/supabase/schema.sql</code>
              </li>
            </ol>
          </div>

          {/* Step 2: Groq */}
          <div className="glass rounded-lg p-4 space-y-3">
            <div className="flex items-center space-x-2">
              <Key className="w-5 h-5 text-purple-500" />
              <h3 className="font-semibold text-lg">Step 2: Get Groq API Key</h3>
            </div>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-300 ml-7">
              <li>
                Go to{' '}
                <a
                  href="https://console.groq.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 inline-flex items-center"
                >
                  console.groq.com
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>Sign up for a free account</li>
              <li>Go to API Keys section</li>
              <li>Create a new API key</li>
              <li>Copy the key (starts with gsk_...)</li>
            </ol>
          </div>

          {/* Step 3: Configure */}
          <div className="glass rounded-lg p-4 space-y-3">
            <h3 className="font-semibold text-lg">Step 3: Update .env.local</h3>
            <p className="text-sm text-gray-300">
              Open <code className="bg-black/30 px-2 py-1 rounded">.env.local</code> and add your
              credentials:
            </p>
            <pre className="bg-black/50 p-4 rounded-lg text-xs overflow-x-auto">
              <code>{`NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
GROQ_API_KEY=gsk_your_groq_api_key_here
NEXT_PUBLIC_GROQ_API_KEY=gsk_your_groq_api_key_here`}</code>
            </pre>
          </div>

          {/* Step 4: Restart */}
          <div className="glass rounded-lg p-4 space-y-3">
            <h3 className="font-semibold text-lg">Step 4: Restart the Server</h3>
            <p className="text-sm text-gray-300">
              After updating .env.local, restart the development server:
            </p>
            <pre className="bg-black/50 p-4 rounded-lg text-xs">
              <code>npm run dev</code>
            </pre>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <p className="text-sm text-blue-300">
              💡 <strong>Tip:</strong> Check{' '}
              <code className="bg-black/30 px-2 py-1 rounded">QUICKSTART.md</code> for detailed
              setup instructions.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
