/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, ChevronRight, Download, ExternalLink, Smartphone, Zap, ShieldCheck, Globe, Cpu, ArrowRight } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Нажмите Старт",
    description: "Начните диалог с ботом VihtVPN в Telegram. Введите или нажмите команду /start для активации вашего доступа.",
    image: "https://picsum.photos/seed/telegram_bot/800/1200",
    accent: "bg-blue-500",
    glow: "shadow-blue-500/20",
    icon: <Zap className="w-6 h-6 text-blue-400" />,
    label: "Activation"
  },
  {
    id: 2,
    title: "Личный кабинет",
    description: "После старта в нижнем меню бота мгновенно появится кнопка «Личный кабинет». Нажмите её для перехода в панель управления.",
    image: "https://picsum.photos/seed/dashboard/800/1200",
    accent: "bg-indigo-500",
    glow: "shadow-indigo-500/20",
    icon: <Smartphone className="w-6 h-6 text-indigo-400" />,
    label: "Dashboard"
  },
  {
    id: 3,
    title: "Подключить устройство",
    description: "В личном кабинете вы увидите статус вашей подписки. Нажмите яркую кнопку «Подключить устройство» для настройки HAPP.",
    image: "https://picsum.photos/seed/connect_device/800/1200",
    accent: "bg-purple-500",
    glow: "shadow-purple-500/20",
    icon: <ExternalLink className="w-6 h-6 text-purple-400" />,
    label: "Integration"
  },
  {
    id: 4,
    title: "Открыть в HAPP",
    description: "Система предложит открыть приложение HAPP. Если оно уже скачано — оно откроется само. Если нет — установите его и повторите нажатие.",
    image: "https://picsum.photos/seed/mobile_app/800/1200",
    accent: "bg-cyan-500",
    glow: "shadow-cyan-500/20",
    icon: <Download className="w-6 h-6 text-cyan-400" />,
    label: "Auto-Config"
  },
  {
    id: 5,
    title: "Успешное соединение",
    description: "Ваша подписка автоматически привяжется к приложению. Теперь вы защищены лучшим шифрованием VihtVPN.",
    image: null,
    accent: "bg-emerald-500",
    glow: "shadow-emerald-500/40",
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    label: "Connected",
    isFinal: true
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-100 font-sans selection:bg-blue-500/30 overflow-x-hidden selection:text-white">
      {/* Liquid Glass Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-blue-600/10 blur-[140px] animate-liquid"
        />
        <motion.div 
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -45, 0],
            x: [0, -80, 0],
            y: [0, -100, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[90%] h-[90%] bg-indigo-600/5 blur-[160px] animate-liquid delay-1000"
        />
        <div className="absolute inset-0 bg-grain opacity-[0.04] mix-blend-overlay"></div>
      </div>

      {/* Navigation / Header */}
      <nav className="relative z-50 border-b border-white/[0.05] bg-black/20 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Globe className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-xl font-black tracking-tighter uppercase block leading-none">VihtVPN</span>
              <span className="text-[10px] font-mono text-slate-500 tracking-widest uppercase">Next Gen Security</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Servers 100% Online</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 group cursor-default">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Update v4.2 Deployment Guide</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white uppercase leading-[0.85] mb-6">
            Почувствуй <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">Свободу Сети</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 font-medium leading-relaxed max-w-2xl">
            Подключение новой версии HAPP VPN займет не более 60 секунд. Следуйте нашей анимированной инструкции для моментального доступа.
          </p>
        </motion.div>
      </header>

      {/* Steps Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Progress Timeline (Desktop) */}
          <div className="hidden lg:block lg:col-span-1 sticky top-32">
            <div className="flex flex-col items-center gap-4">
              {steps.map((s, i) => (
                <div key={s.id} className="flex flex-col items-center gap-1">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-black transition-all duration-300 ${s.id === 1 ? 'border-blue-500 bg-blue-500 text-white shadow-lg shadow-blue-500/30' : 'border-white/10 bg-transparent text-slate-500'}`}>
                    {s.id}
                  </div>
                  {i < steps.length - 1 && <div className="w-px h-12 bg-white/5"></div>}
                </div>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="lg:col-span-11 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
            <AnimatePresence>
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group relative"
                >
                  {/* Fluid Glow Effect */}
                  <div className={`absolute -inset-4 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-30 transition-all duration-700 ${step.glow}`}></div>
                  
                  {/* Liquid Glass Card */}
                  <div className="relative h-full bg-white/[0.03] border border-white/[0.08] p-8 rounded-[2.5rem] backdrop-blur-3xl flex flex-col hover:bg-white/[0.06] transition-all duration-500 overflow-hidden group-hover:animate-liquid group-hover:border-white/20">
                    {/* Interior highlights */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                    <div className="absolute inset-0 bg-grain opacity-[0.02] pointer-events-none"></div>

                    <div className="flex justify-between items-start mb-8">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">{step.label}</span>
                        <h3 className="text-2xl md:text-3xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all duration-300">
                          {step.title}
                        </h3>
                      </div>
                      <div className={`w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                        {step.icon}
                      </div>
                    </div>

                    <p className="text-base text-slate-400 mb-10 leading-relaxed font-medium">
                      {step.description}
                    </p>

                    <div className="mt-auto relative z-10">
                      {step.image ? (
                        <div className="relative aspect-[16/10] bg-black/40 rounded-3xl border border-white/[0.08] overflow-hidden group-hover:border-white/20 transition-all duration-700 shadow-2xl">
                          <img 
                            src={step.image} 
                            alt={step.title}
                            className="w-full h-full object-cover object-top opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                          
                          {/* Visual Overlay Decoration */}
                          <div className="absolute top-4 left-4 flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-white/20"></div>
                            <div className="w-2 h-2 rounded-full bg-white/10"></div>
                          </div>

                          {/* Specific Visual Cues per step */}
                          {step.id === 1 && (
                            <motion.div 
                              animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
                              transition={{ repeat: Infinity, duration: 2 }}
                              className="absolute bottom-6 right-6 px-4 py-2 bg-blue-600 rounded-full text-xs font-black uppercase tracking-widest shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                            >
                              START
                            </motion.div>
                          )}
                          {step.id === 4 && (
                            <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                               <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 transform -rotate-1 shadow-2xl group-hover:rotate-0 transition-transform duration-500">
                                  <span className="text-[10px] font-black uppercase text-white tracking-[0.2em]">Deployment System Interlock</span>
                               </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="relative aspect-[16/10] bg-gradient-to-br from-emerald-500/10 to-blue-500/10 rounded-3xl border border-emerald-500/30 flex items-center justify-center group-hover:border-emerald-500/50 transition-all duration-700 overflow-hidden">
                          {/* Final Connection Visual */}
                          <div className="flex flex-col items-center relative z-10">
                            <motion.div 
                              animate={{ 
                                scale: [1, 1.15, 1],
                                boxShadow: ["0 0 0px rgba(16,185,129,0)", "0 0 40px rgba(16,185,129,0.4)", "0 0 0px rgba(16,185,129,0)"]
                              }}
                              transition={{ repeat: Infinity, duration: 4 }}
                              className="w-24 h-24 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mb-6"
                            >
                              <ShieldCheck className="w-12 h-12 text-emerald-500" strokeWidth={2.5} />
                            </motion.div>
                            <span className="text-sm font-mono font-black text-emerald-500 uppercase tracking-[0.4em] animate-pulse">Secure Link Active</span>
                          </div>
                          
                          {/* Animated background lines for the final success block */}
                          <div className="absolute inset-0 opacity-10">
                            {[...Array(6)].map((_, i) => (
                              <motion.div
                                key={i}
                                animate={{ x: [0, 100, 0], opacity: [0.3, 1, 0.3] }}
                                transition={{ repeat: Infinity, duration: 5 + i, delay: i }}
                                className="absolute h-px w-full bg-white"
                                style={{ top: `${i * 20}%` }}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Actions */}
      <footer className="fixed bottom-0 left-0 w-full z-[60] p-6 lg:p-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex flex-col gap-2 p-6 bg-black/40 backdrop-blur-2xl border border-white/[0.08] rounded-3xl pointer-events-auto"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-white">Full Privacy Encrypted</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-white">Zero-Log Metadata Policy</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full md:w-auto pointer-events-auto"
          >
            <button className="w-full md:w-80 h-16 bg-white text-black font-black uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-4 group transition-all duration-300 hover:bg-slate-100 hover:scale-[1.02] shadow-2xl shadow-white/10 active:scale-95">
              <span>Перейти в Telegram</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </motion.div>
        </div>
      </footer>

      {/* Mobile background decor */}
      <div className="fixed top-1/2 left-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full -translate-x-1/2 -z-1"></div>
    </div>
  );
}
