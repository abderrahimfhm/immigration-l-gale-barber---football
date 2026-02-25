import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Scissors, Trophy, FileText, Send, CheckCircle2, AlertCircle, Upload, Plane, ShieldCheck } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    profession: 'barber',
    fileName: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setFormData({ ...formData, fileName: selectedFile.name });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file) {
      alert("Svp, attacher le reçu de paiement (30 DH) bach t9der tsifet dossier.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Upload to our server using FormData
      const uploadData = new FormData();
      uploadData.append('image', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadData
      });

      if (!response.ok) {
        let errorMsg = "Upload failed";
        try {
          const errData = await response.json();
          errorMsg = errData.error || errorMsg;
        } catch (e) {
          // If response is not JSON (e.g. HTML fallback)
          errorMsg = `Server error (${response.status})`;
        }
        throw new Error(errorMsg);
      }

      const data = await response.json();

      const { fullName, phone, profession } = formData;
      const profText = profession === 'barber' ? '7ella9 (Barber)' : 'Kwayri (Football Player)';
      
      const message = `Salam, bghit ndfa3 dossier dyal l'hijra.\n\n*Smiyti:* ${fullName}\n*Nimirou:* ${phone}\n*Lmihna:* ${profText}\n\n_Hada reçu dyal lkhalas dyal 30 DH:_\n${data.url}`;
      
      const encodedMessage = encodeURIComponent(message);
      const whatsappNumber = '212643587891';
      
      // Open WhatsApp
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
      
    } catch (error) {
      console.error(error);
      alert("W9a3 mochkil f l'upload dyal tsswira. 3awd jereb.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-200">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 text-white p-2 rounded-xl shadow-sm">
              <Plane size={24} className="transform -rotate-45" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Tariq Al-Najah</h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
            <ShieldCheck size={16} />
            <span>Immigration Légale</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-emerald-500/5 blur-[120px] rounded-full -z-10"></div>
        
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium mb-8 shadow-lg shadow-slate-900/20"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Frais de dossier: 30 DH fa9at
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-[1.1] tracking-tight"
          >
            Hajer Kharej Lmaghrib <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
              Bla 7arga, Bla Machakil
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Forsa dyalek bach tbni moust9bal jdid b tari9a 9anouniya. 
            Khtar lmihna dyalek w dfa3 dossier lyouma.
          </motion.p>
        </div>
      </section>

      {/* Professions */}
      <section className="max-w-5xl mx-auto px-4 py-8 mb-12">
        <div className="text-center mb-10">
          <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Lmihan Lmoutaha</h3>
          <p className="text-slate-500">Khtar lmihna li katsal7 lik (Offres Disponibles)</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl hover:border-blue-100 transition-all duration-300"
          >
            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-600 group-hover:text-white">
              <Scissors size={40} />
            </div>
            <h4 className="text-2xl font-bold mb-3 text-slate-900">7ella9 (Barber)</h4>
            <p className="text-slate-500 leading-relaxed">
              Matloubin bzaf f lkharij. Ila knti m3llem f l7issana w 3ndk lkhibra, hadi hya lforsa dyalek bach tkhdem b l9anoun.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl hover:border-emerald-100 transition-all duration-300"
          >
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-emerald-600 group-hover:text-white">
              <Trophy size={40} />
            </div>
            <h4 className="text-2xl font-bold mb-3 text-slate-900">Kwayri (Football)</h4>
            <p className="text-slate-500 leading-relaxed">
              3ndk mwhiba f kourat l9adam? Dfa3 dossier dyalek bach tched tri9 l7i7tiraf f foroq kharij lmaghrib.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-3xl mx-auto px-4 py-12 mb-20">
        <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-slate-900 p-10 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            
            <h3 className="text-3xl font-bold mb-3 relative z-10">Dfa3 Dossier Dyalek Daba</h3>
            <p className="text-slate-300 text-lg relative z-10">
              Frais de dossier: <span className="font-bold text-emerald-400 text-2xl ml-1">30 DH</span>
            </p>
          </div>
          
          <div className="p-8 md:p-10">
            <div className="mb-10 bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4 text-amber-800">
              <AlertCircle className="shrink-0 mt-0.5 text-amber-600" size={24} />
              <div className="text-sm leading-relaxed">
                <strong className="block text-base mb-1 text-amber-900">Tari9at dfa3:</strong> 
                1. 3mer lformulaire lta7t.<br/>
                2. Wjed tsswira dyal reçu dyal lkhalas (30 DH).<br/>
                3. Mli twrek 3la "Sifet f WhatsApp", ghadi tsifet lina lma3loumat w matnsach tsifet tsswira dyal reçu f lmo7adata.
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Smiytk lkamla (Nom Complet)</label>
                  <input 
                    type="text" 
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-900"
                    placeholder="Kteb smiytk hna..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nimirou d tilifoun (Téléphone)</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-900"
                    placeholder="06 XX XX XX XX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Khtar Lmihna (Profession)</label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className={`cursor-pointer border-2 rounded-2xl p-5 flex flex-col items-center gap-3 transition-all ${formData.profession === 'barber' ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600'}`}>
                      <input 
                        type="radio" 
                        name="profession" 
                        value="barber"
                        checked={formData.profession === 'barber'}
                        onChange={handleInputChange}
                        className="sr-only" 
                      />
                      <Scissors size={28} className={formData.profession === 'barber' ? 'text-emerald-600' : 'text-slate-400'} />
                      <span className="font-bold">7ella9</span>
                    </label>
                    
                    <label className={`cursor-pointer border-2 rounded-2xl p-5 flex flex-col items-center gap-3 transition-all ${formData.profession === 'football' ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600'}`}>
                      <input 
                        type="radio" 
                        name="profession" 
                        value="football"
                        checked={formData.profession === 'football'}
                        onChange={handleInputChange}
                        className="sr-only" 
                      />
                      <Trophy size={28} className={formData.profession === 'football' ? 'text-emerald-600' : 'text-slate-400'} />
                      <span className="font-bold">Kwayri</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Upload Reçu dyal lkhalas (30 DH)</label>
                  <label className="cursor-pointer border-2 border-dashed border-slate-300 hover:border-emerald-500 hover:bg-emerald-50/50 rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-slate-50 transition-all group">
                    <input 
                      type="file" 
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="sr-only" 
                    />
                    <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-slate-400 group-hover:text-emerald-500 transition-colors">
                      <Upload size={28} />
                    </div>
                    {formData.fileName ? (
                      <div className="text-emerald-600 font-medium flex items-center gap-2">
                        <CheckCircle2 size={18} />
                        {formData.fileName}
                      </div>
                    ) : (
                      <>
                        <p className="text-slate-700 font-medium mb-1">Wrek hna bach t'upload reçu</p>
                        <p className="text-slate-500 text-sm">Awla dir glisser-déposer (Images, PDF)</p>
                      </>
                    )}
                  </label>
                  <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                    <AlertCircle size={14} />
                    Mora matwrek 3la "Sifet", matnsach t'attacher had reçu f WhatsApp.
                  </p>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full text-white font-bold py-5 px-8 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-xl text-lg group ${
                  isSubmitting 
                    ? 'bg-slate-400 cursor-not-allowed shadow-none' 
                    : 'bg-slate-900 hover:bg-emerald-600 shadow-slate-900/10 hover:shadow-emerald-600/20'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                    Kantsnaw tsswira tt'uploada...
                  </>
                ) : (
                  <>
                    <Send size={22} className="group-hover:translate-x-1 transition-transform" />
                    Sifet Dossier f WhatsApp
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-6 opacity-50">
            <Plane size={24} className="transform -rotate-45" />
            <span className="text-xl font-bold tracking-tight text-white">Tariq Al-Najah</span>
          </div>
          <p className="mb-2">© 2026 Tariq Al-Najah. Tous droits réservés.</p>
          <p className="text-slate-500 text-sm">
            Contact direct WhatsApp: <a href="https://wa.me/212643587891" className="text-emerald-500 hover:underline">0643587891</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
