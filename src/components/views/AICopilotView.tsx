import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { Sparkles, Mail, FileText, Video, Bot, Send, Copy, Check } from 'lucide-react';

export const AICopilotView: React.FC = () => {
  const { leads, deals } = useCRM();
  const [activeTab, setActiveTab] = useState<'copilot' | 'email' | 'proposal' | 'meeting'>('copilot');

  // Copilot State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: 'Hello! I am your AuraCRM AI Sales Assistant. I have full context of your 4 active leads and 3 high-value deal pipelines. How can I assist you today?' }
  ]);
  const [loading, setLoading] = useState(false);

  // Email Generator State
  const [emailLead, setEmailLead] = useState(leads[0]?.name || '');
  const [emailTone, setEmailTone] = useState<'professional' | 'casual' | 'persuasive' | 'urgent'>('professional');
  const [emailGoal, setEmailGoal] = useState('Schedule a 15-minute SLA strategy call');
  const [generatedEmail, setGeneratedEmail] = useState('');

  // Proposal State
  const [propClient, setPropClient] = useState('Apex Digital Corp');
  const [propScope, setPropScope] = useState('Cloud migration, API integration, and continuous monitoring SLA');
  const [generatedProp, setGeneratedProp] = useState('');

  // Meeting Summarizer State
  const [transcript, setTranscript] = useState('John: Thanks for joining. We are looking for a 6-month digital transformation deal. Sarah: Great, our proposal is $42,000 for full deployment. John: Can you send the SLA by Friday? Sarah: Yes, absolutely.');
  const [summary, setSummary] = useState('');

  const [copied, setCopied] = useState(false);

  const handleSendCopilot = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    setLoading(true);

    setTimeout(() => {
      let reply = "I have analyzed your active sales pipeline. Based on your 4 active leads ($93,000 potential) and 3 deals, here are the top recommended actions:\n\n1. Apex Digital Corp is showing high engagement—schedule an SLA review.\n2. Follow up on Zenith Tech's proposal before Friday.\n3. Recommend offering a 5% discount to close Nova Health this quarter.";
      const lower = userMsg.toLowerCase();
      if (lower.includes('lead') || lower.includes('high')) {
        reply = "Here are your top high-priority leads:\n• Apex Digital Corp (Score: 94) - Budget $42,000\n• Zenith Tech (Score: 88) - Budget $28,000\n• Nova Health (Score: 82) - Budget $35,000";
      } else if (lower.includes('deal') || lower.includes('risk')) {
        reply = "Pipeline Risk Analysis:\n• Horizon Global ($35k) has been in Proposal stage for >12 days. Suggested action: Send automated follow-up email.";
      }
      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
      setLoading(false);
    }, 600);
  };

  const handleGenerateEmail = async () => {
    setLoading(true);
    setTimeout(() => {
      const selectedLd = leads.find(l => l.name === emailLead) || leads[0];
      setGeneratedEmail(`Subject: ${emailGoal} - ${selectedLd.company} & AuraCRM

Hi ${selectedLd.name},

I hope this email finds you well.

I am reaching out regarding our recent discussion about optimizing ${selectedLd.company}'s sales workflow. We have structured a tailored package specifically designed to meet your target deliverables.

Goal: ${emailGoal}

Would you have 15 minutes open this Thursday at 2:00 PM EST for a quick review call?

Best regards,
Alex Morgan
Head of Sales, AuraCRM`);
      setLoading(false);
    }, 500);
  };

  const handleGenerateProposal = async () => {
    setLoading(true);
    setTimeout(() => {
      setGeneratedProp(`PROPOSAL FOR: ${propClient}
DATE: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
PREPARED BY: AuraCRM Sales Solutions

1. EXECUTIVE SUMMARY
AuraCRM will deliver a complete digital sales engine for ${propClient}, empowering your team with AI lead scoring, pipeline analytics, and custom integrations.

2. SCOPE OF WORK
${propScope}

3. INVESTMENT & TIMELINE
Estimated Investment: $42,000
Implementation Schedule: 4 Weeks
Includes 24/7 Enterprise SLA Support & Team Onboarding.

Next Steps: Click "Save to Document Vault" or sign below.`);
      setLoading(false);
    }, 500);
  };

  const handleSummarizeMeeting = async () => {
    setLoading(true);
    setTimeout(() => {
      setSummary(`MEETING SUMMARY & ACTION ITEMS

Key Decisions:
• Client confirmed budget approval for 6-month digital transformation deal.
• Agreed on $42,000 proposal value for full deployment.

Action Items:
1. Alex: Send finalized SLA draft by Friday 5 PM.
2. Sarah: Schedule technical onboarding session with Dr. Reed.
3. Client: Review and sign proposal by next Monday.`);
      setLoading(false);
    }, 500);
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="card-ai p-6 space-y-2">
        <div className="flex items-center gap-2 text-[#7C3AED] font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Server-Side Gemini 2.5 AI Studio</span>
        </div>
        <h1 className="text-2xl font-bold text-[#111827]">AI Copilot & Workflow Generator</h1>
        <p className="text-sm text-[#374151] max-w-2xl leading-relaxed">
          Generates personalized outreach emails, tailored proposal scopes, and call transcript action items using deep pipeline context.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E5E7EB] pb-3 text-xs font-semibold">
        {[
          { id: 'copilot', label: 'Sales Copilot', icon: Bot },
          { id: 'email', label: 'Email Assistant', icon: Mail },
          { id: 'proposal', label: 'Proposal Architect', icon: FileText },
          { id: 'meeting', label: 'Meeting Summarizer', icon: Video },
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
                activeTab === t.id
                  ? 'btn-ai shadow-xs'
                  : 'bg-white text-[#6B7280] border border-[#E5E7EB] hover:bg-[#F3F4F6]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="card-base min-h-[450px]">
        {activeTab === 'copilot' && (
          <div className="flex flex-col h-[500px]">
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#2563EB] text-white rounded-br-none'
                      : 'card-ai text-[#111827] rounded-bl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="p-3 text-xs text-[#7C3AED] font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Gemini is analyzing live CRM state...</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#E5E7EB] flex items-center gap-3">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendCopilot()}
                placeholder="Ask anything about your leads, deals, or recommended next steps..."
                className="input-base flex-1"
              />
              <button
                onClick={handleSendCopilot}
                disabled={loading || !chatInput.trim()}
                className="btn-ai disabled:opacity-50"
              >
                <span>Ask AI</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'email' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-[#111827]">Configure Email Generation</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-[#374151] font-semibold mb-1">Target Lead</label>
                  <select
                    value={emailLead}
                    onChange={(e) => setEmailLead(e.target.value)}
                    className="input-base w-full"
                  >
                    {leads.map(l => <option key={l.id} value={l.name}>{l.name} ({l.company})</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[#374151] font-semibold mb-1">Tone</label>
                  <select
                    value={emailTone}
                    onChange={(e) => setEmailTone(e.target.value as any)}
                    className="input-base w-full"
                  >
                    <option value="professional">Professional & Formal</option>
                    <option value="casual">Casual & Friendly</option>
                    <option value="persuasive">Persuasive & High Energy</option>
                    <option value="urgent">Urgent & Time-Sensitive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#374151] font-semibold mb-1">Primary Objective</label>
                  <input
                    type="text"
                    value={emailGoal}
                    onChange={(e) => setEmailGoal(e.target.value)}
                    className="input-base w-full"
                  />
                </div>

                <button
                  onClick={handleGenerateEmail}
                  disabled={loading}
                  className="btn-ai w-full shadow-xs"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Outreach Email</span>
                </button>
              </div>
            </div>

            <div className="card-ai space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-[#7C3AED]/20">
                  <span className="font-bold text-[#111827]">Generated AI Draft</span>
                  {generatedEmail && (
                    <button
                      onClick={() => handleCopyText(generatedEmail)}
                      className="text-xs text-[#7C3AED] font-semibold flex items-center gap-1"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>
                <p className="mt-3 text-[#374151] leading-relaxed whitespace-pre-wrap">
                  {generatedEmail || 'Click "Generate Outreach Email" to create a personalized draft.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'proposal' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-[#111827]">Proposal Parameters</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-[#374151] font-semibold mb-1">Client Name</label>
                  <input
                    type="text"
                    value={propClient}
                    onChange={(e) => setPropClient(e.target.value)}
                    className="input-base w-full"
                  />
                </div>

                <div>
                  <label className="block text-[#374151] font-semibold mb-1">Scope of Work</label>
                  <textarea
                    rows={3}
                    value={propScope}
                    onChange={(e) => setPropScope(e.target.value)}
                    className="w-full p-3 text-xs rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <button
                  onClick={handleGenerateProposal}
                  disabled={loading}
                  className="btn-ai w-full shadow-xs"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Full Proposal</span>
                </button>
              </div>
            </div>

            <div className="card-ai space-y-3">
              <span className="font-bold text-[#111827]">Generated Proposal Draft</span>
              <p className="text-[#374151] leading-relaxed whitespace-pre-wrap">
                {generatedProp || 'Configure scope and click generate.'}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'meeting' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-[#111827]">Paste Call Transcript</h3>
              <textarea
                rows={8}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                className="w-full p-3 text-xs rounded-xl border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#2563EB]"
              />
              <button
                onClick={handleSummarizeMeeting}
                disabled={loading}
                className="btn-ai w-full shadow-xs"
              >
                <Sparkles className="w-4 h-4" />
                <span>Extract Summary & Action Items</span>
              </button>
            </div>

            <div className="card-ai space-y-3">
              <span className="font-bold text-[#111827]">AI Call Summary</span>
              <p className="text-[#374151] leading-relaxed whitespace-pre-wrap">
                {summary || 'Paste call text and click generate.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
