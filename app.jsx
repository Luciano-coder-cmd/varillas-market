import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, ShoppingCart, Store, MapPin, Heart, PlusCircle, 
  Bot, Send, ShieldCheck, TrendingUp, AlertTriangle, 
  CreditCard, MessageSquare, Info, X
} from 'lucide-react';

// API Key para el entorno de ejecución de la IA
const apiKey = ""; 

const App = () => {
  const [view, setView] = useState('home');
  const [cart, setCart] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', text: '¡Hola! Soy Vara IA, tu asistente de Las Varillas. ¿Buscás algo para el finde?' }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // --- LÓGICA DE INTELIGENCIA ARTIFICIAL (FASE 2) ---
  const askVaraIA = async (query) => {
    if (!query.trim()) return;
    
    const newMessages = [...chatMessages, { role: 'user', text: query }];
    setChatMessages(newMessages);
    setUserInput('');
    setIsAiLoading(true);

    try {
      const response = await fetch(https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Actúa como Vara IA, un asistente experto en comercio local de Las Varillas, Córdoba. 
          Responde de forma amable y menciona lugares o modismos locales si es posible. 
          El usuario pregunta: ${query}` }] }]
        })
      });

      const data = await response.json();
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Perdón, perdí la señal cerca de la terminal. ¿Me repetís?";
      
      setChatMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      setChatMessages(prev => [...prev, { role: 'ai', text: "Error de conexión. Intentá de nuevo." }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- DEFENSA CONTRA ATAQUES (FASE 3) ---
  const sanitizeInput = (text) => {
    // Sanitización para prevenir ataques XSS (Hacking Ético)
    return text.replace(/[<>]/g, ""); 
  };

  const products = [
    { id: 1, title: "Zapatillas Running", price: 85000, shop: "Calzados Elías", category: "Indumentaria", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { id: 2, title: "Set de Herramientas", price: 120000, shop: "Ferretería Stefano", category: "Ferretería", image: "https://images.unsplash.com/photo-1572721419147-23b984f1e59f?w=400" },
    { id: 3, title: "Cafetera Express", price: 340000, shop: "Hogar Valentín", category: "Electro", image: "https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=400" }
  ];

  const Home = () => (
    <div className="p-4 max-w-6xl mx-auto animate-in fade-in duration-700">
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-8 text-white mb-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <h2 className="text-4xl font-black mb-2 italic">Varillas Market 2.0</h2>
          <p className="text-blue-200 text-lg mb-6 max-w-md font-medium">Potenciando el comercio de Las Varillas con IA Cognitiva.</p>
          <button onClick={() => setView('monetization')} className="bg-yellow-400 text-blue-900 px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-lg">
            <TrendingUp size={18} /> Plan de Negocios
          </button>
        </div>
        <Bot className="absolute right-[-20px] bottom-[-20px] text-white/5 w-64 h-64 rotate-12" />
      </div>

      <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <MapPin className="text-red-500" /> Comercios Destacados
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
            <div className="overflow-hidden rounded-xl h-48 mb-4">
              <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={p.title} />
            </div>
            <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-1 rounded-md font-bold uppercase tracking-wider">{p.shop}</span>
            <h3 className="font-bold text-lg mt-2 text-gray-800">{p.title}</h3>
            <p className="text-2xl font-black text-blue-900 mt-2">${p.price.toLocaleString()}</p>
            <button onClick={() => setCart([...cart, p])} className="w-full mt-4 bg-gray-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:bg-blue-600 transition-colors">
              <PlusCircle size={18} /> Comprar
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const MonetizationPlan = () => (
    <div className="p-4 max-w-3xl mx-auto space-y-6 animate-in slide-in-from-right-10 duration-500">
... (Quedan 119 líneas)
