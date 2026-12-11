'use client';

import React, { useState } from 'react';
import { Film, UserCheck, CheckCircle2, AlertCircle, Send, ArrowRight } from 'lucide-react';

interface InquirySectionProps {
  initialTab?: 'screening' | 'recruitment';
}

export function InquirySection({ initialTab = 'screening' }: InquirySectionProps) {
  const [tab, setTab] = useState<'screening' | 'recruitment'>(initialTab);

  // Screening form state
  const [screeningData, setScreeningData] = useState({
    name: '',
    email: '',
    organization: '',
    filmInterest: 'Aethelgard: The Rain Architect',
    territory: 'Global / Worldwide',
    notes: '',
  });
  const [screeningSubmitted, setScreeningSubmitted] = useState(false);
  const [screeningError, setScreeningError] = useState('');

  // Recruitment form state
  const [recruitData, setRecruitData] = useState({
    name: '',
    email: '',
    discipline: 'Key Animator (原画 Genga)',
    portfolioUrl: '',
    preferredMedium: 'Traditional 2B Pencil + Clip Studio Paint',
    statement: '',
  });
  const [recruitSubmitted, setRecruitSubmitted] = useState(false);
  const [recruitError, setRecruitError] = useState('');

  const handleScreeningSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!screeningData.name.trim() || !screeningData.email.trim() || !screeningData.organization.trim()) {
      setScreeningError('Please complete your name, official organization, and contact email.');
      return;
    }
    if (!screeningData.email.includes('@') || !screeningData.email.includes('.')) {
      setScreeningError('Please provide a valid institutional email address.');
      return;
    }
    setScreeningError('');
    setScreeningSubmitted(true);
  };

  const handleRecruitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recruitData.name.trim() || !recruitData.email.trim() || !recruitData.portfolioUrl.trim()) {
      setRecruitError('Please provide your name, contact email, and portfolio URL.');
      return;
    }
    if (!recruitData.portfolioUrl.startsWith('http://') && !recruitData.portfolioUrl.startsWith('https://')) {
      setRecruitError('Please provide a full portfolio URL starting with https://');
      return;
    }
    setRecruitError('');
    setRecruitSubmitted(true);
  };

  return (
    <section id="recruitment" className="py-20 lg:py-28 border-b border-white/8 bg-[#07090e]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-[#ff4655] mb-2">
            Inquiries & Production Office · お問い合わせ・採用
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Connect with Studio Kaisei
          </h2>
          <p className="mt-3 text-sm text-white/70">
            Whether booking theatrical screening rights or submitting an animator portfolio, our Tokyo
            production desk reviews all inquiries within two business days.
          </p>
        </div>

        {/* Form Container */}
        <div className="rounded-md border border-white/15 bg-[#10131d] overflow-hidden shadow-2xl">
          {/* Segmented Tab Bar */}
          <div className="grid grid-cols-2 border-b border-white/10 bg-[#0d0f17]">
            <button
              onClick={() => {
                setTab('screening');
                setScreeningSubmitted(false);
              }}
              className={`py-4 px-6 text-xs sm:text-sm font-semibold tracking-wider flex items-center justify-center gap-2 transition-colors ${
                tab === 'screening'
                  ? 'bg-[#10131d] text-white border-b-2 border-[#ff4655]'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <Film className="w-4 h-4 text-[#ff4655]" />
              <span className="whitespace-nowrap shrink-0">Screening & Licensing</span>
            </button>

            <button
              onClick={() => {
                setTab('recruitment');
                setRecruitSubmitted(false);
              }}
              className={`py-4 px-6 text-xs sm:text-sm font-semibold tracking-wider flex items-center justify-center gap-2 transition-colors ${
                tab === 'recruitment'
                  ? 'bg-[#10131d] text-white border-b-2 border-[#ff4655]'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4 text-[#ff4655]" />
              <span className="whitespace-nowrap shrink-0">Atelier Recruitment</span>
            </button>
          </div>

          <div className="p-8 sm:p-10">
            {tab === 'screening' ? (
              screeningSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#ff4655]/20 text-[#ff4655] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Inquiry Received</h3>
                  <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{screeningData.name}</strong> from{' '}
                    <strong className="text-white">{screeningData.organization}</strong>. Our international
                    distribution liaison will dispatch screener credentials for{' '}
                    <em className="text-[#ff4655]">{screeningData.filmInterest}</em> to{' '}
                    <span className="font-mono text-white/90">{screeningData.email}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setScreeningSubmitted(false);
                      setScreeningData({
                        name: '',
                        email: '',
                        organization: '',
                        filmInterest: 'Aethelgard: The Rain Architect',
                        territory: 'Global / Worldwide',
                        notes: '',
                      });
                    }}
                    className="mt-4 px-4 py-2 text-xs font-mono text-white/60 hover:text-white border border-white/10 rounded-sm"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleScreeningSubmit} className="space-y-6">
                  {screeningError && (
                    <div className="p-3 rounded-sm bg-red-950/50 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{screeningError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        value={screeningData.name}
                        onChange={(e) => setScreeningData({ ...screeningData, name: e.target.value })}
                        placeholder="e.g. Elena Rostova"
                        className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                        Institutional Email *
                      </label>
                      <input
                        type="email"
                        value={screeningData.email}
                        onChange={(e) => setScreeningData({ ...screeningData, email: e.target.value })}
                        placeholder="e.g. acquisitions@festival.org"
                        className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                        Organization / Festival / Distributor *
                      </label>
                      <input
                        type="text"
                        value={screeningData.organization}
                        onChange={(e) => setScreeningData({ ...screeningData, organization: e.target.value })}
                        placeholder="e.g. Venice Biennale / Janus Films"
                        className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                        Production of Interest
                      </label>
                      <select
                        value={screeningData.filmInterest}
                        onChange={(e) => setScreeningData({ ...screeningData, filmInterest: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#0a0d14] border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                      >
                        <option value="Aethelgard: The Rain Architect">Aethelgard: The Rain Architect (2026 Feature)</option>
                        <option value="Chronicles of the Wind Lantern">Chronicles of the Wind Lantern (2024 Feature)</option>
                        <option value="Starlight Sovereign: Nocturne">Starlight Sovereign: Nocturne (OVA Series)</option>
                        <option value="Future Slate Co-Production">Future Slate / International Co-Production</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                      Screening Context & Proposal Notes
                    </label>
                    <textarea
                      rows={3}
                      value={screeningData.notes}
                      onChange={(e) => setScreeningData({ ...screeningData, notes: e.target.value })}
                      placeholder="Please indicate festival dates, requested projection format (DCP 4K, ProRes, secure online screener), or distribution territories..."
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#ff4655] hover:bg-[#e03a48] active:scale-[0.98] transition-all rounded-sm whitespace-nowrap shrink-0 shadow-lg shadow-[#ff4655]/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Screening Request</span>
                  </button>
                </form>
              )
            ) : recruitSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#ff4655]/20 text-[#ff4655] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Application Logged</h3>
                <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{recruitData.name}</strong>. Your portfolio for{' '}
                  <strong className="text-white">{recruitData.discipline}</strong> has been transferred to Chief
                  Animation Director Chieko Tanaka and Supervising Director Renjiro Sato. We will reach out to{' '}
                  <span className="font-mono text-white/90">{recruitData.email}</span>.
                </p>
                <button
                  onClick={() => {
                    setRecruitSubmitted(false);
                    setRecruitData({
                      name: '',
                      email: '',
                      discipline: 'Key Animator (原画 Genga)',
                      portfolioUrl: '',
                      preferredMedium: 'Traditional 2B Pencil + Clip Studio Paint',
                      statement: '',
                    });
                  }}
                  className="mt-4 px-4 py-2 text-xs font-mono text-white/60 hover:text-white border border-white/10 rounded-sm"
                >
                  Submit Another Portfolio
                </button>
              </div>
            ) : (
              <form onSubmit={handleRecruitSubmit} className="space-y-6">
                {recruitError && (
                  <div className="p-3 rounded-sm bg-red-950/50 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{recruitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      value={recruitData.name}
                      onChange={(e) => setRecruitData({ ...recruitData, name: e.target.value })}
                      placeholder="e.g. Kenji Takahashi"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                      Contact Email *
                    </label>
                    <input
                      type="email"
                      value={recruitData.email}
                      onChange={(e) => setRecruitData({ ...recruitData, email: e.target.value })}
                      placeholder="e.g. kenji.art@domain.jp"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                      Department / Position *
                    </label>
                    <select
                      value={recruitData.discipline}
                      onChange={(e) => setRecruitData({ ...recruitData, discipline: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#0a0d14] border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                    >
                      <option value="Key Animator (原画 Genga)">Key Animator (原画 Genga) · Tokyo Studio</option>
                      <option value="In-Between Animator (動画 Douga)">In-Between Animator (動画 Douga)</option>
                      <option value="Background Painter (背景美術 Bijutsu)">Background Painter (背景美術 Bijutsu)</option>
                      <option value="Compositing Director (撮影 Satsuei)">Compositing Director (撮影 Satsuei)</option>
                      <option value="Production Coordinator (制作進行 Seisaku)">Production Coordinator (制作進行)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                      Portfolio / Reel URL (https://) *
                    </label>
                    <input
                      type="url"
                      value={recruitData.portfolioUrl}
                      onChange={(e) => setRecruitData({ ...recruitData, portfolioUrl: e.target.value })}
                      placeholder="https://artstation.com/... or Google Drive"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                    Primary Tools & Animation Experience
                  </label>
                  <input
                    type="text"
                    value={recruitData.preferredMedium}
                    onChange={(e) => setRecruitData({ ...recruitData, preferredMedium: e.target.value })}
                    placeholder="e.g. Physical 2B peg-bar, Clip Studio Paint EX, TVPaint, Nicker Gouache"
                    className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                    Personal Statement / Production Cuts you are proud of
                  </label>
                  <textarea
                    rows={3}
                    value={recruitData.statement}
                    onChange={(e) => setRecruitData({ ...recruitData, statement: e.target.value })}
                    placeholder="Share a short note about the kind of physical motion or painting philosophy you wish to develop with Studio Kaisei..."
                    className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-sm text-sm text-white focus:outline-none focus:border-[#ff4655] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#ff4655] hover:bg-[#e03a48] active:scale-[0.98] transition-all rounded-sm whitespace-nowrap shrink-0 shadow-lg shadow-[#ff4655]/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Portfolio Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
