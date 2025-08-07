import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { BinancePayDeposit } from "@/components/BinancePayDeposit";
import { BinancePayReceive } from "@/components/BinancePayReceive";
import { LogOut, Settings, Shield, Bell, BarChart3, Globe, CreditCard, Cog } from "lucide-react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
// import { useToast } from "@/hooks/use-toast"; // Removed for clean UI
import "../styles/widget-styles.css";
import { SiNetflix, SiSpotify, SiApple, SiAmazon, SiUber, SiSteam, SiStarbucks, SiBitcoin, SiEthereum, SiSolana } from 'react-icons/si';
import { MdFastfood, MdAccountBalance, MdTrendingUp } from 'react-icons/md';
import { useLocation } from "wouter";
import PurchaseHistory from "./purchase-history";

interface ClientDashboardProps {
  user: { id: number; username: string; role: string };
  onLogout: () => void;
}

export default function ClientDashboard({ user, onLogout }: ClientDashboardProps) {
  const [activeTab, setActiveTab] = useState("home");
  const [, setLocation] = useLocation();
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [settings, setSettings] = useState({
    notifications: true,
    biometry: true,
    darkMode: true
  });
  
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showCardNumbers, setShowCardNumbers] = useState(false);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [isSecondCardFlipped, setIsSecondCardFlipped] = useState(false);
  
  // Dados dos cartões virtuais
  const virtualCards = [
    {
      id: 1,
      name: "BurgerCard Premium",
      type: "PREMIUM",
      number: "5432 1098 7654 8419",
      cvv: "847",
      expiry: "12/28",
      balance: 2500.00,
      color: "from-orange-600 via-orange-500 to-orange-600",
      colorBack: "from-orange-700 via-orange-600 to-orange-800",
      holder: "BITFOUNDER",
      isFlipped: isCardFlipped,
      setFlipped: setIsCardFlipped
    },
    {
      id: 2,
      name: "BurgerCard Blue",
      type: "STANDARD",
      number: "4567 8901 2345 6789",
      cvv: "321",
      expiry: "08/27",
      balance: 750.50,
      color: "from-blue-600 via-blue-500 to-blue-600",
      colorBack: "from-blue-700 via-blue-600 to-blue-800",
      holder: "BITFOUNDER",
      isFlipped: isSecondCardFlipped,
      setFlipped: setIsSecondCardFlipped
    }
  ];

  const [showAddCardMenu, setShowAddCardMenu] = useState(false);
  const [isCardBlocked, setIsCardBlocked] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [showCryptoModal, setShowCryptoModal] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [showCurrencySelector, setShowCurrencySelector] = useState(false);
  const [showPurchaseHistory, setShowPurchaseHistory] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  
  // Menu lateral e sistema de widgets
  const [showSideMenu, setShowSideMenu] = useState(false);
  const [isWidgetEditMode, setIsWidgetEditMode] = useState(false);
  const [isCryptoEditMode, setIsCryptoEditMode] = useState(false);

  const [widgetOrder, setWidgetOrder] = useState(['balance', 'actions', 'cryptocurrencies', 'recent-activity']);
  const [draggedWidget, setDraggedWidget] = useState<string | null>(null);
  const [draggedCrypto, setDraggedCrypto] = useState<number | null>(null);
  
  // Debug state changes
  useEffect(() => {
    console.log("selectedTransaction changed:", selectedTransaction);
  }, [selectedTransaction]);
  
  useEffect(() => {
    console.log("showTransactionModal changed:", showTransactionModal);
  }, [showTransactionModal]);

  
  const { t, i18n } = useTranslation();


  // const { toast } = useToast(); // Removed for clean UI

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('greeting.morning');
    if (hour < 18) return t('greeting.afternoon');
    return t('greeting.evening');
  };

  // Language change function
  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    console.log("Action completed")
  }

  // Get flag for current language
  const getCurrentFlag = () => {
    switch(i18n.language) {
      case 'pt-BR': return '🇧🇷';
      case 'en-US': return '🇺🇸';
      case 'es-ES': return '🇪🇸';
      case 'it-IT': return '🇮🇹';
      case 'fr-FR': return '🇫🇷';
      default: return '🇧🇷';
    }
  };;

  // Settings toggle functions
  const toggleSetting = (setting: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
    
    if (setting === 'darkMode') {
      setIsDarkMode(!settings.darkMode);
    }
    
    console.log("Action completed")
  };

  // Action handlers
  const handleQRGenerate = () => {
    console.log("Action completed")
  };

  const handleBackup = () => {
    console.log("Action completed")
  };

  const handleSupport = () => {
    console.log("Action completed")
  };

  // Funções do sistema de widgets e menu lateral
  const handleLongPressStart = (callback: () => void) => {
    const timer = setTimeout(() => {
      callback();
    }, 1500); // 1.5 segundos
    setLongPressTimer(timer);
  };

  const handleLongPressEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const enterWidgetEditMode = () => {
    setIsWidgetEditMode(true);
    // Feedback tátil
    if (navigator.vibrate) {
      navigator.vibrate(200);
    }
  };

  const exitWidgetEditMode = () => {
    setIsWidgetEditMode(false);
    setDraggedWidget(null);
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const enterCryptoEditMode = () => {
    setIsCryptoEditMode(true);
    // Feedback tátil
    if (navigator.vibrate) {
      navigator.vibrate(200);
    }
  };

  const exitCryptoEditMode = () => {
    setIsCryptoEditMode(false);
    setDraggedCrypto(null);
  };

  // Funções de arrastar widgets
  const handleWidgetDragStart = (widgetId: string, e: React.DragEvent) => {
    setDraggedWidget(widgetId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleWidgetDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleWidgetDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (!draggedWidget) return;

    const currentIndex = widgetOrder.indexOf(draggedWidget);
    if (currentIndex === -1 || currentIndex === targetIndex) return;

    const newOrder = [...widgetOrder];
    newOrder.splice(currentIndex, 1);
    newOrder.splice(targetIndex, 0, draggedWidget);
    
    setWidgetOrder(newOrder);
    setDraggedWidget(null);
  };

  const handleWidgetDragEnd = () => {
    setDraggedWidget(null);
  };

  // Temporariamente removido - será movido para depois de cryptoOrder



  const handleBlockCard = () => {
    setIsCardBlocked(!isCardBlocked);
    console.log("Action completed")
  };

  const handleStatement = () => {
    console.log("Action completed")
  };



  const handleViewCard = (cardId: number) => {
    setShowCardNumbers(!showCardNumbers);
    console.log("Action completed")
  };



  const handleAddCard = () => {
    console.log("Action completed")
  };

  // Generate realistic Burger ID
  const generateBurgerID = (userId: number) => {
    return `BBC${userId.toString().padStart(6, '0')}${Math.floor(Math.random() * 99 + 10)}`;
  };

  // Função para renderizar um cartão individual
  const renderVirtualCard = (card: any) => (
    <div key={card.id} className="perspective-1000 w-full h-56 mb-6">
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
        card.isFlipped ? 'rotate-y-180' : ''
      }`}>
        
        {/* Card Front - Bitcoin Orange Design */}
        <Card className={`absolute inset-0 backface-hidden bg-gradient-to-br from-orange-500 to-orange-600 border-0 text-white overflow-hidden relative shadow-xl transition-all duration-500 transform ${
          isCardBlocked ? 'opacity-60 grayscale' : ''
        } ${showCardNumbers ? 'scale-105' : 'scale-100'}`}>
          <CardContent className="p-6">
            <div className="relative z-10 h-44 flex flex-col justify-between">
              {/* Card Header - Only Last 4 Digits */}
              <div className="flex justify-between items-start">
                <div className="transition-all duration-500">
                  {showCardNumbers ? (
                    <div className="space-y-2">
                      <div className="text-white text-xl font-mono tracking-wider">
                        {card.number}
                      </div>
                      <div className="text-white/90 text-sm font-medium">{card.holder}</div>
                      <div className="text-white/80 text-sm">Válido até: {card.expiry}</div>
                      <div className="text-white/80 text-sm">CVV: {card.cvv}</div>
                    </div>
                  ) : (
                    <div>
                      <div className="text-white text-xl font-mono tracking-wider">•• {card.number.slice(-4)}</div>
                    </div>
                  )}
                </div>
                {isCardBlocked && (
                  <div className="text-red-300 text-xs font-medium">🔒</div>
                )}
              </div>
              
              {/* Center Area - Clean */}
              <div className="flex-1 flex items-center justify-center">
                {!showCardNumbers && (
                  <div className="text-center opacity-30">
                    <div className="w-12 h-12 mx-auto bg-white/10 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H11.5v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.64c.1 1.7 1.36 2.66 2.86 2.97V19h1.71v-1.69c1.48-.29 2.72-1.2 2.72-2.84 0-1.85-1.43-2.71-3.62-3.33z"/>
                      </svg>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Card Footer - Only Visa Logo */}
              <div className="flex justify-end items-end">
                <svg className="w-14 h-5 fill-white" viewBox="0 0 192 60" xmlns="http://www.w3.org/2000/svg">
                  <path d="M71.2 17.9l-7.2 24.8h-5.7L53 26.5c-.8-1.5-1.5-2.1-2.9-2.7-2.3-.9-6-.9-6-.9V22h10.4c1.3 0 2.5 1 2.8 2.7l2.5 13.4 6.2-16.1h5.2zm24.9 0l-4.1 24.8h-4.9l4.1-24.8h4.9zM118.1 43c-2.8 0-5.6-.9-7.4-2.4l1.2-4.4s2.3 1.7 5.3 1.7c1.7 0 3.4-.6 3.4-2.1 0-1.2-1.4-1.9-3.6-2.8-3.6-1.5-5.9-3.9-5.9-6.6 0-5.3 4.7-9.1 11.2-9.1 2.4 0 4.5.5 5.9 1.2l-1.1 4.3s-1.8-1.1-4.5-1.1c-1.7 0-3.1.7-3.1 1.9 0 1.1 1.7 1.7 3.9 2.7 3.8 1.6 5.6 3.9 5.6 6.8 0 5.3-4.1 9.9-11 9.9zm20.8.2c-6.8 0-11.4-4.6-11.4-12.8 0-8.8 5.2-13.3 12.2-13.3 6.6 0 11.1 4.4 11.1 12.6 0 9.1-5.4 13.5-11.9 13.5zm.4-21.5c-3.4 0-6.1 2.9-6.1 8.5 0 5 2.3 8.3 6 8.3 3.6 0 6.1-3.1 6.1-8.6 0-4.8-2.2-8.2-6-8.2z"/>
                </svg>
              </div>
            </div>
            
            {/* Background Effects */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-300/20 to-transparent rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-orange-300/20 to-transparent rounded-full blur-xl"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-white/5 to-yellow-300/10 rounded-full blur-3xl"></div>
            </div>
          </CardContent>
        </Card>

        {/* Card Back */}
        <Card className={`absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br ${card.colorBack} border-0 text-white overflow-hidden relative shadow-xl transition-all duration-300 ${
          isCardBlocked ? 'opacity-60 grayscale' : ''
        }`}>
          <CardContent className="p-6">
            <div className="relative z-10 h-44 flex flex-col justify-between">
              {/* Back Header */}
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-white/90 text-sm font-bold tracking-wide">INFORMAÇÕES COMPLETAS</div>
                  <div className="text-yellow-200 text-xs font-bold uppercase tracking-wider">{card.name.toUpperCase()}</div>
                </div>
                <div className="text-white/70 text-xs uppercase tracking-wide">CVV</div>
                <div className="text-2xl font-bold text-white font-mono">{card.cvv}</div>
              </div>
              
              {/* Complete Card Details */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-white/60 text-xs uppercase mb-1">Número Completo</div>
                    <div className="text-sm font-mono font-bold text-white tracking-wider">{card.number}</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-white/60 text-xs uppercase mb-1">Validade</div>
                    <div className="text-lg font-bold text-white">{card.expiry}</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-white/60 text-xs uppercase mb-1">Tipo</div>
                    <div className="text-sm font-bold text-white">Virtual {card.type}</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-white/60 text-xs uppercase mb-1">Rede</div>
                    <div className="text-sm font-bold text-white">Mastercard</div>
                  </div>
                </div>
              </div>
              
              {/* Security Strip */}
              <div className="bg-black/30 h-8 -mx-6 flex items-center justify-end pr-6">
                <div className="text-white/80 text-xs font-mono">AUTHORIZED SIGNATURE</div>
              </div>
            </div>
            
            {/* Background Effects for Back */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-red-400/20 to-transparent rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tr from-yellow-300/20 to-transparent rounded-full blur-xl"></div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Card Actions */}
      <div className="px-4 py-1">
        <div className="grid grid-cols-4 gap-3 max-w-xs mx-auto">
          <button 
            onClick={() => handleViewCard(card.id)}
            className="group flex flex-col items-center justify-center space-y-1.5 p-3 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                isDarkMode ? 'fill-white' : 'fill-black'
              }`} viewBox="0 0 24 24">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
            </div>
            <span className="text-xs font-medium text-center text-white transition-opacity duration-300 group-hover:opacity-80">
              {card.isFlipped ? 'Frente' : 'Ver'}
            </span>
          </button>
          
          <button 
            onClick={handleBlockCard}
            className="group flex flex-col items-center justify-center space-y-1.5 p-3 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              {isCardBlocked ? (
                <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                  isDarkMode ? 'fill-white' : 'fill-black'
                }`} viewBox="0 0 24 24">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
                </svg>
              ) : (
                <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                  isDarkMode ? 'fill-white' : 'fill-black'
                }`} viewBox="0 0 24 24">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM12 3c1.66 0 3 1.34 3 3v2H9V6c0-1.66 1.34-3 3-3zm6 17H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
                </svg>
              )}
            </div>
            <span className="text-xs font-medium text-center text-white transition-opacity duration-300 group-hover:opacity-80">
              {isCardBlocked ? 'Ativo' : 'Bloquear'}
            </span>
          </button>
          
          <button 
            onClick={() => console.log("Action completed")}
            className="group flex flex-col items-center justify-center space-y-1.5 p-3 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                isDarkMode ? 'fill-white' : 'fill-black'
              }`} viewBox="0 0 24 24">
                <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
              </svg>
            </div>
            <span className="text-xs font-medium text-center text-white transition-opacity duration-300 group-hover:opacity-80">
              Limites
            </span>
          </button>
          
          <button 
            onClick={() => console.log("Action completed")}
            className="group flex flex-col items-center justify-center space-y-1.5 p-3 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                isDarkMode ? 'fill-white' : 'fill-black'
              }`} viewBox="0 0 24 24">
                <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
              </svg>
            </div>
            <span className="text-xs font-medium text-center text-white transition-opacity duration-300 group-hover:opacity-80">
              Config
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  // Preços das criptomoedas (cotações reais atualizadas)
  const cryptoPrices = {
    BTC: 118301, // Bitcoin - $118,301
    ETH: 3554,   // Ethereum - $3,554  
    SOL: 177.58, // Solana - $177.58
    USDT: 1,     // Tether USD - $1.00
    USDC: 1      // USD Coin - $1.00
  };

  const [cryptoOrder, setCryptoOrder] = useState([
    { symbol: "USDT", name: "Tether USD", amount: 1200.00, usdValue: 1200.00, change: "+0.1%", isPinned: false },
    { symbol: "BTC", name: "Bitcoin", amount: 0.008465, usdValue: 1000.00, change: "+2.4%", isPinned: false },
    { symbol: "SOL", name: "Solana", amount: 2.825, usdValue: 500.00, change: "+1.8%", isPinned: false },
    { symbol: "ETH", name: "Ethereum", amount: 0.4222, usdValue: 1500.00, change: "+3.2%", isPinned: false },
    { symbol: "USDC", name: "USD Coin", amount: 800.00, usdValue: 800.00, change: "0.0%", isPinned: false }
  ]);

  const [isDragging, setIsDragging] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [dragStartPosition, setDragStartPosition] = useState({ x: 0, y: 0 });
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);
  const [originalWidgetOrder, setOriginalWidgetOrder] = useState([
    'balance',
    'actions', 
    'cryptocurrencies',
    'recent-activity'
  ]);

  // Taxas de conversão atualizadas (cotações reais)
  const exchangeRates = {
    USD: 1,
    BRL: 5.58,    // Real Brasileiro - cotação real
    EUR: 0.860,   // Euro - cotação real
    GBP: 0.719,   // Libra Esterlina - cotação real
    JPY: 150.25,  // Iene Japonês
    CHF: 0.89,    // Franco Suíço
    CAD: 1.35,    // Dólar Canadense
    AUD: 1.52,    // Dólar Australiano
    BTC: 1/cryptoPrices.BTC, // Bitcoin - preço real $118,301
    ETH: 1/cryptoPrices.ETH, // Ethereum - preço real $3,554
    SOL: 1/cryptoPrices.SOL, // Solana - preço real $177.58
    USDT: 1,      // Tether USD sempre 1:1
    USDC: 1,      // USD Coin sempre 1:1
    BURGER: 2.5   // BurgerCoin - moeda do app
  };

  // Moedas disponíveis
  const availableCurrencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'BRL', symbol: 'R$', name: 'Real Brasileiro' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    { code: 'BTC', symbol: '₿', name: 'Bitcoin' },
    { code: 'ETH', symbol: 'Ξ', name: 'Ethereum' },
    { code: 'SOL', symbol: '◎', name: 'Solana' },
    { code: 'USDT', symbol: '₮', name: 'Tether' },
    { code: 'USDC', symbol: '$', name: 'USD Coin' },
    { code: 'BURGER', symbol: '🍔', name: 'BurgerCoin' }
  ];

  // Calculate total portfolio value after cryptoOrder is declared
  const totalPortfolioUSD = cryptoOrder.reduce((sum, crypto) => sum + crypto.usdValue, 0);
  
  const exchangeRate = exchangeRates[selectedCurrency] || 1;
  const totalPortfolioInSelectedCurrency = totalPortfolioUSD * exchangeRate;
  const selectedCurrencyData = availableCurrencies.find(curr => curr.code === selectedCurrency) || availableCurrencies[0];

  // Wallet data using cryptoOrder
  const walletData = {
    balance: {
      usd: totalPortfolioUSD,
      brl: totalPortfolioUSD * 5.58
    },
    cryptos: cryptoOrder.map(crypto => ({
      symbol: crypto.symbol,
      amount: crypto.amount,
      isPinned: crypto.isPinned
    }))
  };

  // Função para converter valores USD para moeda selecionada
  const convertUSDToSelectedCurrency = (usdAmount) => {
    return usdAmount * (exchangeRates[selectedCurrency] || 1);
  };

  // Função para gerar ícones de criptomoedas
  const getCryptoIcon = (symbol, className = "w-8 h-8") => {
    switch (symbol) {
      case "BTC": return <SiBitcoin className={`${className} text-orange-500`} />;
      case "ETH": return <SiEthereum className={`${className} text-blue-600`} />;
      case "SOL": return (
        <svg className={`${className} text-purple-500`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M7.65 14.74L19.74 2.65c.3-.3.8-.09.8.35v5.65c0 .28.22.5.5.5h1c.55 0 1 .45 1 1v10c0 .55-.45 1-1 1H2c-.55 0-1-.45-1-1v-5c0-.28.22-.5.5-.5h5.65c.39 0 .6-.47.35-.8z"/>
        </svg>
      );
      case "USDT": return (
        <svg className={`${className} text-green-500`} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fill="currentColor"/>
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">T</text>
        </svg>
      );
      case "USDC": return (
        <svg className={`${className} text-blue-500`} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fill="currentColor"/>
          <text x="12" y="16" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">C</text>
        </svg>
      );
      case "BURGER": return (
        <svg className={`${className} text-orange-600`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.5,1.5C10.73,1.5 9.17,2.67 8.42,4.31C8.41,4.32 8.41,4.33 8.4,4.34C8.39,4.35 8.39,4.36 8.38,4.37C8.37,4.38 8.37,4.39 8.36,4.4C8.35,4.41 8.35,4.42 8.34,4.43C8.33,4.44 8.33,4.45 8.32,4.46C8.31,4.47 8.31,4.48 8.3,4.49C8.29,4.5 8.29,4.51 8.28,4.52C8.27,4.53 8.27,4.54 8.26,4.55C8.25,4.56 8.25,4.57 8.24,4.58C8.23,4.59 8.23,4.6 8.22,4.61C8.21,4.62 8.21,4.63 8.2,4.64C8.19,4.65 8.19,4.66 8.18,4.67C8.17,4.68 8.17,4.69 8.16,4.7C8.15,4.71 8.15,4.72 8.14,4.73C8.13,4.74 8.13,4.75 8.12,4.76H4.5C3.67,4.76 3,5.43 3,6.26V17.5C3,18.33 3.67,19 4.5,19H20.5C21.33,19 22,18.33 22,17.5V6.26C22,5.43 21.33,4.76 20.5,4.76H16.88C16.83,2.67 15.27,1.5 12.5,1.5Z"/>
        </svg>
      );
      default: return <MdTrendingUp className={className} />;
    }
  };

  // Função para gerar ícones das empresas
  const getCompanyIcon = (merchant, type) => {
    const iconClass = "w-6 h-6";
    switch (merchant) {
      case "Netflix": return <SiNetflix className={iconClass} />;
      case "Spotify Premium": return <SiSpotify className={iconClass} />;
      case "McDonald's": return <MdFastfood className={iconClass} />;
      case "Apple Store": return <SiApple className={iconClass} />;
      case "Amazon Prime": return <SiAmazon className={iconClass} />;
      case "Uber": return <SiUber className={iconClass} />;
      case "Steam": return <SiSteam className={iconClass} />;
      case "Starbucks": return <SiStarbucks className={iconClass} />;
      case "Transferência": 
      case "Depósito": return <MdAccountBalance className={iconClass} />;
      default: 
        if (type === "Depósito") return <MdAccountBalance className={iconClass} />;
        return <MdTrendingUp className={iconClass} />;
    }
  };



  const recentTransactions = [
    {
      id: 1,
      type: "Compra",
      merchant: "Netflix",
      amount: -15.99,
      usdAmount: -15.99,
      currency: "BRL",
      time: "14:32",
      fullDate: "2025-01-19 21:21:13",
      date: "2025-01-19 21:21:13",
      status: "Cleared",
      category: "Streaming",
      description: "Netflix Premium Plan - Monthly Subscription",
      location: "São Paulo, Brasil",
      cardUsed: "BurgerCard Premium •••• 8419",
      cardNumber: "•••• 8419",
      transactionId: "txn_nf8VpuUHNql",
      exchangeRate: "1 USD = 5.58 BRL",
      paymentMethod: "Virtual Card",
      fees: 0.00,
      originalCurrency: "USD",
      mcc: "Video Entertainment/Movie Theaters",
      channel: "ECOMMERCE",
      merchantCity: "SAO PAULO",
      merchantCountry: "BRA"
    },
    {
      id: 2,
      type: "Compra",
      merchant: "Spotify Premium",
      amount: -9.99,
      usdAmount: -9.99,
      currency: "BRL",
      time: "12:45",
      fullDate: "2025-01-19 18:45:13",
      date: "2025-01-19 18:45:13",
      status: "Cleared",
      category: "Música",
      description: "Spotify Premium Individual - Monthly",
      location: "Online Purchase",
      cardUsed: "BurgerCard Premium •••• 8419",
      cardNumber: "•••• 8419",
      transactionId: "txn_sp7VpuUHNql",
      exchangeRate: "1 USD = 5.58 BRL",
      paymentMethod: "Virtual Card",
      fees: 0.00,
      originalCurrency: "USD",
      mcc: "Digital Music Services",
      channel: "ECOMMERCE",
      merchantCity: "SAO PAULO",
      merchantCountry: "BRA"
    },
    {
      id: 3,
      type: "Compra", 
      merchant: "Uber",
      amount: -28.45,
      usdAmount: -28.45,
      currency: "BRL",
      time: "10:22",
      fullDate: "2025-01-19 15:22:13",
      date: "2025-01-19 15:22:13",
      status: "Cleared",
      category: "Transport",
      description: "Uber Trip - Vila Madalena to Centro",
      location: "São Paulo, Brasil",
      cardUsed: "BurgerCard Premium •••• 8419",
      cardNumber: "•••• 7503",
      transactionId: "tid_f9VpuUHNql",
      exchangeRate: "1 USD = 5.58 BRL",
      paymentMethod: "Virtual Card",
      fees: 0.00,
      originalCurrency: "USD",
      mcc: "Taxicabs/Limousines",
      channel: "ECOMMERCE",
      merchantCity: "SAO PAULO", 
      merchantCountry: "BRA"
    },
    {
      id: 4,
      type: "Compra",
      merchant: "Apple Store",
      amount: -2.99,
      usdAmount: -2.99,
      time: "09:15",
      fullDate: "19 Jan 2025, 09:15",
      status: "Concluído",
      category: "Apps",
      description: "App Store Purchase - Procreate",
      location: "App Store Brasil",
      cardUsed: "BurgerCard Premium •••• 8419",
      transactionId: "TXN-APL-2025011904",
      exchangeRate: "1 USD = 5.58 BRL",
      paymentMethod: "Virtual Card",
      fees: 0.00,
      originalCurrency: "USD"
    },
    {
      id: 5,
      type: "Compra", 
      merchant: "Amazon Prime",
      amount: -14.99,
      usdAmount: -14.99,
      time: "Ontem",
      fullDate: "18 Jan 2025, 16:22",
      status: "Concluído",
      category: "Assinatura",
      description: "Amazon Prime Video - Monthly Subscription",
      location: "Online Purchase",
      cardUsed: "BurgerCard Blue •••• 6789",
      transactionId: "TXN-AMZ-2025011805",
      exchangeRate: "1 USD = 5.58 BRL",
      paymentMethod: "Virtual Card",
      fees: 0.00,
      originalCurrency: "USD"
    },
    {
      id: 6,
      type: "Compra",
      merchant: "Uber",
      amount: -8.75,
      usdAmount: -8.75,
      time: "Ontem",
      fullDate: "18 Jan 2025, 11:30",
      status: "Concluído",
      category: "Transporte",
      description: "Uber Trip - Vila Madalena to Itaim Bibi",
      location: "São Paulo, Brasil",
      cardUsed: "BurgerCard Premium •••• 8419",
      transactionId: "TXN-UBR-2025011806",
      exchangeRate: "1 USD = 5.58 BRL",
      paymentMethod: "Virtual Card",
      fees: 0.00,
      originalCurrency: "USD"
    },
    {
      id: 7,
      type: "Depósito",
      merchant: "Recarga BurgerCard",
      amount: +100.00,
      usdAmount: +100.00,
      time: "2 dias",
      fullDate: "17 Jan 2025, 09:45",
      status: "Concluído",
      category: "Depósito",
      description: "BTC to USD Conversion - Wallet Top-up",
      location: "BurgerPay Platform",
      cardUsed: "BurgerCard Premium •••• 8419",
      transactionId: "TXN-DEP-2025011707",
      exchangeRate: "1 BTC = 118,301 USD",
      paymentMethod: "Bitcoin Conversion",
      fees: 2.50,
      originalCurrency: "BTC",
      cryptoAmount: "0.000845 BTC"
    }
  ];

  // Função para reordenar criptomoedas
  const handleDragStart = (index, e) => {
    if (!isEditMode) return;
    setDraggedIndex(index);
    setIsDragging(true);
    
    // Adiciona efeito visual de shake/tremor
    e.target.style.transform = 'scale(1.05) rotate(1deg)';
  };

  const handleDragEnd = (e) => {
    setDraggedIndex(null);
    setIsDragging(false);
    
    // Remove efeito visual
    if (e.target) {
      e.target.style.transform = '';
    }
  };

  // Crypto-specific drag handlers
  const handleCryptoDragStart = (index, e) => {
    if (!isCryptoEditMode) return;
    setDraggedIndex(index);
    setIsDragging(true);
    
    // Adiciona efeito visual
    e.target.style.transform = 'scale(1.05) rotate(1deg)';
  };

  const handleCryptoDragEnd = (e) => {
    setDraggedIndex(null);
    setIsDragging(false);
    
    // Remove efeito visual
    if (e.target) {
      e.target.style.transform = '';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) return;

    const newOrder = [...cryptoOrder];
    const draggedItem = newOrder[draggedIndex];
    
    // Remove o item da posição original
    newOrder.splice(draggedIndex, 1);
    // Insere na nova posição
    newOrder.splice(dropIndex, 0, draggedItem);
    
    setCryptoOrder(newOrder);
    setDraggedIndex(null);
    setIsDragging(false);
    
    console.log("Action completed")
  };

  // Função para deletar criptomoeda
  const deleteCrypto = (index) => {
    const newOrder = [...cryptoOrder];
    const deletedCrypto = newOrder[index];
    newOrder.splice(index, 1);
    setCryptoOrder(newOrder);
    
    console.log("Action completed")
  };

  // Função para fixar/desafixar criptomoeda
  const togglePin = (index) => {
    const newOrder = [...cryptoOrder];
    newOrder[index].isPinned = !newOrder[index].isPinned;
    setCryptoOrder(newOrder);
    
    console.log("Action completed")
  };

  // Handle long press para ativar modo de edição
  const handleMouseDown = (index, e) => {
    setDragStartPosition({ x: e.clientX, y: e.clientY });
    const timer = setTimeout(() => {
      setIsEditMode(true);
      // Vibração suave se disponível
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
      console.log("Action completed")
    }, 800); // 800ms para long press
    setLongPressTimer(timer);
  };

  const handleMouseUp = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleMouseMove = (e) => {
    if (longPressTimer) {
      const distance = Math.sqrt(
        Math.pow(e.clientX - dragStartPosition.x, 2) + 
        Math.pow(e.clientY - dragStartPosition.y, 2)
      );
      
      // Se o usuário mover mais de 10px, cancela o long press
      if (distance > 10) {
        clearTimeout(longPressTimer);
        setLongPressTimer(null);
      }
    }
  };

  // Função para sair do modo de edição
  const exitEditMode = () => {
    setIsEditMode(false);
    setIsDragging(false);
    setDraggedIndex(null);
    console.log("Action completed")
  };

  // Funções para widget drag-and-drop
  const handleWidgetLongPress = (widgetId, e) => {
    setDragStartPosition({ x: e.clientX, y: e.clientY });
    const timer = setTimeout(() => {
      setOriginalWidgetOrder([...widgetOrder]); // Salva o estado original
      setIsWidgetEditMode(true);
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    }, 800);
    setWidgetLongPressTimer(timer);
  };

  const handleWidgetMouseUp = () => {
    if (widgetLongPressTimer) {
      clearTimeout(widgetLongPressTimer);
      setWidgetLongPressTimer(null);
    }
  };

  const handleWidgetMouseMove = (e) => {
    if (widgetLongPressTimer) {
      const distance = Math.sqrt(
        Math.pow(e.clientX - dragStartPosition.x, 2) + 
        Math.pow(e.clientY - dragStartPosition.y, 2)
      );
      
      if (distance > 10) {
        clearTimeout(widgetLongPressTimer);
        setWidgetLongPressTimer(null);
      }
    }
  };





  // Função para limpar todos os estados de edição
  const clearAllEditStates = () => {
    setIsWidgetEditMode(false);
    setDraggedWidget(null);
    setIsEditMode(false);
    setIsDragging(false);
    setDraggedIndex(null);
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
    if (widgetLongPressTimer) {
      clearTimeout(widgetLongPressTimer);
      setWidgetLongPressTimer(null);
    }
  };

  const cancelWidgetEditMode = () => {
    setWidgetOrder([...originalWidgetOrder]); // Restaura o estado original
    clearAllEditStates(); // Limpa todos os estados
    console.log("Action completed")
  };

  // Componentes de Widget individuais
  
  // Card de saldo simples no lado esquerdo
  const BalanceWidget = ({ widgetId }) => (
    <div 
      {...(isWidgetEditMode && {
        draggable: true,
        onDragStart: (e) => handleWidgetDragStart(widgetId, e),
        onDragOver: handleWidgetDragOver,
        onDrop: (e) => handleWidgetDrop(e, widgetId),
        onMouseDown: (e) => handleWidgetLongPress(widgetId, e),
        onMouseUp: handleWidgetMouseUp,
        onMouseMove: handleWidgetMouseMove,
        onMouseLeave: handleWidgetMouseUp,
      })}
      className={`transition-all duration-300 ${
        isWidgetEditMode ? 'widget-edit-mode widget-wave cursor-move' : ''
      } ${
        draggedWidget === widgetId ? 'widget-dragging' : ''
      }`}
    >
      {/* Card Elegante de Saldo - Estilo Dark */}
      <div className={`rounded-2xl p-6 backdrop-blur-md border transition-all duration-500 shadow-2xl ${
        isDarkMode 
          ? 'bg-gradient-to-br from-zinc-900/90 via-zinc-800/90 to-zinc-900/90 border-zinc-700/50 shadow-black/20' 
          : 'bg-gradient-to-br from-white/95 via-gray-50/95 to-white/95 border-gray-200/50 shadow-gray-500/10'
      }`}>
        {/* Header com Seletor de Moeda */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
            <span className={`text-sm font-semibold transition-colors ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>Portfolio Total</span>
          </div>
          
          {/* Dropdown Clean - Símbolos + Siglas */}
          <div className="relative">
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className={`text-xs font-bold px-2 py-1.5 pr-5 rounded-lg cursor-pointer transition-all duration-200 border-0 appearance-none ${
                isDarkMode 
                  ? 'bg-zinc-800/60 hover:bg-zinc-700/60 text-gray-300 hover:text-white' 
                  : 'bg-gray-100/60 hover:bg-gray-200/60 text-gray-700 hover:text-gray-900'
              }`}
            >
              <option value="USD">$ USD</option>
              <option value="BRL">R$ BRL</option>
              <option value="EUR">€ EUR</option>
              <option value="GBP">£ GBP</option>
              <option value="JPY">¥ JPY</option>
              <option value="CHF">CHF</option>
              <option value="CAD">C$ CAD</option>
              <option value="AUD">A$ AUD</option>
              <option value="BTC">₿ BTC</option>
              <option value="ETH">Ξ ETH</option>
              <option value="SOL">◎ SOL</option>
              <option value="USDT">₮ USDT</option>
              <option value="USDC">$ USDC</option>
              <option value="BURGER">🍔 BURGER</option>
            </select>
            <div className="absolute inset-y-0 right-1 flex items-center pointer-events-none">
              <svg className={`w-3 h-3 transition-colors ${
                isDarkMode ? 'fill-gray-400' : 'fill-gray-600'
              }`} viewBox="0 0 24 24">
                <path d="M7,10L12,15L17,10H7Z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Área Clicável do Saldo */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setLocation('/history');
          }}
          className="w-full text-left transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer bg-transparent border-none group"
        >
          <div className={`text-sm mb-2 transition-colors ${
            isDarkMode ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-600 group-hover:text-gray-700'
          }`}>{t('titles.totalBalance')}</div>
          <div className={`text-3xl font-bold mb-3 transition-colors ${
            isDarkMode ? 'text-white group-hover:text-orange-400' : 'text-gray-900 group-hover:text-orange-500'
          }`}>
            {selectedCurrencyData?.symbol}{(() => {
              // Calcular saldo total real somando todas as criptomoedas
              const totalUsdValue = cryptoOrder.reduce((sum, crypto) => sum + crypto.usdValue, 0);
              const convertedValue = totalUsdValue * (exchangeRates[selectedCurrency] || 1);
              return convertedValue.toLocaleString(
                selectedCurrency === 'BRL' ? 'pt-BR' : 
                selectedCurrency === 'EUR' ? 'de-DE' : 
                selectedCurrency === 'GBP' ? 'en-GB' : 'en-US', {
                minimumFractionDigits: selectedCurrency === 'BTC' || selectedCurrency === 'ETH' ? 6 : 2,
                maximumFractionDigits: selectedCurrency === 'BTC' || selectedCurrency === 'ETH' ? 8 : 2
              });
            })()}
          </div>
          <div className={`text-xs flex items-center space-x-2 transition-all duration-300 ${
            isDarkMode ? 'text-gray-500 group-hover:text-orange-400' : 'text-gray-600 group-hover:text-orange-500'
          }`}>
            <span>{t('buttons.view')} {t('titles.recentActivity')}</span>
            <svg className="w-3 h-3 transition-all duration-300 group-hover:translate-x-1 fill-current" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );

  const ActionsWidget = ({ widgetId }) => (
    <div 
      className="transition-all duration-300"
    >
      {/* Clean Action Buttons */}
      <div className="grid grid-cols-4 gap-3">
        <button 
          onClick={() => {
            console.log("Navigating to deposit page");
            setLocation("/deposit");
          }}
          className="group flex flex-col items-center justify-center space-y-2 p-4 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm shadow-lg group-hover:shadow-xl transition-all duration-300">
            <svg className={`w-6 h-6 transition-colors duration-300 ${
              isDarkMode ? 'fill-white group-hover:opacity-80' : 'fill-black group-hover:opacity-80'
            }`} viewBox="0 0 24 24">
              <path d="M12 21l8-8h-6V5h-4v8H4z"/>
            </svg>
          </div>
          <span className="text-xs font-bold text-center text-white transition-opacity duration-300 tracking-wide group-hover:opacity-80">
            {t('buttons.deposit')}
          </span>
        </button>

        <button 
          onClick={() => {
            console.log("Navigating to send page");
            setLocation("/send");
          }}
          className="group flex flex-col items-center justify-center space-y-2 p-4 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm shadow-lg group-hover:shadow-xl transition-all duration-300">
            <svg className={`w-6 h-6 transition-colors duration-300 ${
              isDarkMode ? 'fill-white group-hover:opacity-80' : 'fill-black group-hover:opacity-80'
            }`} viewBox="0 0 24 24">
              <path d="M12 3l-8 8h6v8h4v-8h6z"/>
            </svg>
          </div>
          <span className="text-xs font-bold text-center text-white transition-opacity duration-300 tracking-wide group-hover:opacity-80">
            {t('buttons.send')}
          </span>
        </button>

        <button 
          onClick={() => {
            console.log("Navigating to withdraw page");
            setLocation("/withdraw");
          }}
          className="group flex flex-col items-center justify-center space-y-2 p-4 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm shadow-lg group-hover:shadow-xl transition-all duration-300">
            <svg className={`w-6 h-6 transition-colors duration-300 ${
              isDarkMode ? 'fill-white group-hover:opacity-80' : 'fill-black group-hover:opacity-80'
            }`} viewBox="0 0 24 24">
              <path d="M19,13H5V11H19V13Z"/>
            </svg>
          </div>
          <span className="text-xs font-bold text-center text-white transition-opacity duration-300 tracking-wide group-hover:opacity-80">
            Sacar
          </span>
        </button>

        <button 
          onClick={() => setActiveTab("benefits")}
          className="group flex flex-col items-center justify-center space-y-2 p-4 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm shadow-lg group-hover:shadow-xl transition-all duration-300">
            <svg className={`w-6 h-6 transition-colors duration-300 ${
              isDarkMode ? 'fill-white group-hover:opacity-80' : 'fill-black group-hover:opacity-80'
            }`} viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <span className="text-xs font-bold text-center text-white transition-opacity duration-300 tracking-wide group-hover:opacity-80">
            {t('navigation.benefits')}
          </span>
        </button>
      </div>
    </div>
  );

  const CryptocurrencyWidget = ({ widgetId }) => (
    <div 
      className={`transition-all duration-300 ${
        isWidgetEditMode ? 'widget-edit-mode widget-wave cursor-move' : ''
      } ${
        draggedWidget === widgetId ? 'widget-dragging' : ''
      }`}
      draggable={isWidgetEditMode}
      onDragStart={(e) => handleWidgetDragStart(widgetId, e)}
      onDragEnd={handleWidgetDragEnd}
      onMouseDown={() => !isWidgetEditMode && handleLongPressStart(enterWidgetEditMode)}
      onMouseUp={handleLongPressEnd}
      onMouseLeave={handleLongPressEnd}
      onTouchStart={() => !isWidgetEditMode && handleLongPressStart(enterWidgetEditMode)}
      onTouchEnd={handleLongPressEnd}
    >
      {/* Cryptocurrency List Widget */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-4">
          <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Criptomoedas
          </h3>
          {isCryptoEditMode && (
            <button
              onClick={() => console.log("Add crypto")}
              className="p-2 rounded-full bg-green-600 hover:bg-green-500 text-white text-sm"
            >
              +
            </button>
          )}
        </div>
        
        <div className="space-y-2">
          {cryptoOrder.map((crypto, index) => (
            <div
              key={crypto.symbol}
              className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-zinc-900/60 border border-zinc-800/40 hover:bg-zinc-900/80' 
                  : 'bg-white/80 border border-gray-200/40 hover:bg-white/100'
              } ${
                isCryptoEditMode ? 'cursor-move border-orange-500/50' : 'cursor-pointer'
              }`}
              draggable={isCryptoEditMode}
              onDragStart={(e) => handleCryptoDragStart(index, e)}
              onDragEnd={handleCryptoDragEnd}
              onClick={() => !isCryptoEditMode && console.log(`Navigate to ${crypto.symbol}`)}
            >
              <div className="flex items-center space-x-3">
                {getCryptoIcon(crypto.symbol, "w-10 h-10")}
                <div>
                  <div className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {crypto.symbol}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {crypto.name}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  ${crypto.usdValue.toLocaleString()}
                </div>
                <div className={`text-sm ${
                  crypto.change.includes('+') ? 'text-green-400' : 
                  crypto.change.includes('-') ? 'text-red-400' : 
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {crypto.change}
                </div>
              </div>
              
              {isCryptoEditMode && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const newOrder = cryptoOrder.filter((_, i) => i !== index);
                    setCryptoOrder(newOrder);
                  }}
                  className="ml-2 p-1 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const RecentActivityWidget = ({ widgetId }) => (
    <div 
      className={`transition-all duration-300 ${
        isWidgetEditMode ? 'widget-edit-mode widget-wave cursor-move' : ''
      } ${
        draggedWidget === widgetId ? 'widget-dragging' : ''
      }`}
    >
      {/* Elegant Recent Activity */}
      <div className="space-y-2 px-4">
        <div className="flex items-center justify-between py-2">
          <h3 className={`font-semibold text-lg transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {t('titles.recentActivity')}
          </h3>
          <button 
            onClick={() => setLocation('/transaction-history')}
            className={`text-sm transition-colors hover:underline ${
              isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'
            }`}
          >
            {t('labels.viewHistory')}
          </button>
        </div>
        <div className="space-y-1.5">
          {recentTransactions.slice(0, 4).map((tx) => (
            <button
              key={tx.id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log("NAVEGANDO PARA TRANSAÇÃO:", tx.merchant);
                const transactionData = encodeURIComponent(JSON.stringify(tx));
                setLocation(`/transaction-details?data=${transactionData}`);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-lg transition-all duration-200 text-left ${
                isDarkMode 
                  ? 'hover:bg-white/5' 
                  : 'hover:bg-black/5'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <div className={`w-8 h-8 flex items-center justify-center transition-all duration-200 ${
                  isDarkMode ? 'text-white/70' : 'text-black/70'
                }`}>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    {tx.merchant === "Netflix" ? (
                      <path d="M5.398 0v.006c3.028 8.556 5.37 15.175 8.348 23.596 2.344.058 4.85.398 4.854.398-2.8-7.924-5.923-16.747-8.487-24zm8.489 0v9.63L18.6 22.951c-.043-7.86-.004-15.71.002-22.95zM5.398 1.05V24c2.873-.086 5.81-.406 8.487-.507V1.05z"/>
                    ) : tx.merchant === "Spotify Premium" ? (
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z"/>
                    ) : tx.merchant === "McDonald's" ? (
                      <path d="M21.8 12.025c0 .84-2.726 5.618-3.466 6.632-.74 1.012-1.235 1.748-2.675 1.748s-1.935-.736-2.675-1.748S9.518 12.865 9.518 12.025c0-.84.74-1.52 1.653-1.52s1.653.68 1.653 1.52zm-15.118 0c0 .84 2.726 5.618 3.466 6.632.74 1.012 1.235 1.748 2.675 1.748s1.935-.736 2.675-1.748 3.466-5.792 3.466-6.632c0-.84-.74-1.52-1.653-1.52s-1.653.68-1.653 1.52z"/>
                    ) : tx.merchant === "Apple Store" ? (
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    ) : tx.merchant === "Amazon Prime" ? (
                      <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.99.638-2.54 1.204-4.62 1.687-2.073.48-4.16.72-6.257.72-3.908 0-7.448-.955-10.623-2.88-.151-.09-.218-.194-.218-.312 0-.06.03-.134.09-.21l.05-.078zm14.036-11.748c.684-.442 1.23-1.16 1.23-2.16 0-1.554-1.007-2.845-2.845-2.845-.684 0-1.277.273-1.688.715-.41.442-.547 1.007-.547 1.554 0 1.007.684 1.415 1.277 1.415.137 0 .273-.027.41-.082.547-.218.82-.547.82-1.007 0-.273-.137-.41-.273-.41-.027 0-.055.027-.082.027-.027 0-.055-.027-.055-.055 0-.082.082-.137.192-.137.192 0 .383.164.383.41 0 .547-.41.957-1.007 1.007-.41.027-.82-.137-1.092-.41-.273-.273-.41-.684-.41-1.092 0-.684.41-1.277 1.092-1.688.684-.41 1.415-.41 2.16 0 .82.41 1.277 1.23 1.277 2.16 0 1.277-.684 2.16-1.823 2.845l-.684.41c-.41.273-.684.684-.684 1.23v.273c0 .082.055.137.137.137h.41c.082 0 .137-.055.137-.137v-.273c0-.41.192-.684.547-.957l.82-.547z"/>
                    ) : tx.merchant === "Uber" ? (
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.182c5.427 0 9.818 4.391 9.818 9.818S17.427 21.818 12 21.818 2.182 17.427 2.182 12 6.573 2.182 12 2.182zM12 6.545c-.6 0-1.091.491-1.091 1.091v4.364c0 .6.491 1.091 1.091 1.091s1.091-.491 1.091-1.091V7.636c0-.6-.491-1.091-1.091-1.091zm0 8.727c-.6 0-1.091.491-1.091 1.091s.491 1.091 1.091 1.091 1.091-.491 1.091-1.091-.491-1.091-1.091-1.091z"/>
                    ) : tx.type === "Depósito" ? (
                      <path d="M12 3l-8 8h6v8h4v-8h6l-8-8z"/>
                    ) : (
                      <path d="M7 14l5-5 5 5z"/>
                    )}
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className={`font-medium text-sm truncate transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {tx.merchant}
                  </div>
                  <div className={`text-xs transition-colors ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {tx.time} • {tx.category}
                  </div>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={`font-semibold text-sm ${tx.usdAmount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {tx.usdAmount > 0 ? '+' : ''}{selectedCurrencyData?.symbol}{Math.abs(convertUSDToSelectedCurrency(tx.usdAmount)).toFixed(2)}
                </div>
                <div className={`text-xs transition-colors ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {tx.status}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderOldHomeContent = () => (
    <div className="space-y-4 pb-20">
      {/* Balance & Quick Actions Layout */}
      <div className="space-y-4 px-4 pb-4">


        {/* Clean Action Buttons */}
        <div className="grid grid-cols-4 gap-3">
          <button 
            onClick={() => setShowDepositModal(true)}
            className="group flex flex-col items-center justify-center space-y-2 p-4 rounded-xl border-2 border-transparent transition-all duration-300 hover:border-orange-500/30"
          >
            <div className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 rounded-full group-hover:border-orange-500 transition-all duration-300">
              <svg className="w-6 h-6 fill-gray-400 group-hover:fill-orange-500 transition-colors duration-300" viewBox="0 0 24 24">
                <path d="M12 21l8-8h-6V5h-4v8H4z"/>
              </svg>
            </div>
            <span className="text-xs font-bold text-center text-gray-400 group-hover:text-orange-400 transition-colors duration-300 tracking-wide">
              {t('buttons.deposit')}
            </span>
          </button>

          <button 
            onClick={() => setShowReceiveModal(true)}
            className="group flex flex-col items-center justify-center space-y-2 p-4 rounded-xl border-2 border-transparent transition-all duration-300 hover:border-orange-500/30"
          >
            <div className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 rounded-full group-hover:border-orange-500 transition-all duration-300">
              <svg className="w-6 h-6 fill-gray-400 group-hover:fill-orange-500 transition-colors duration-300" viewBox="0 0 24 24">
                <path d="M12 3l-8 8h6v8h4v-8h6z"/>
              </svg>
            </div>
            <span className="text-xs font-bold text-center text-gray-400 group-hover:text-orange-400 transition-colors duration-300 tracking-wide">
              {t('buttons.send')}
            </span>
          </button>

          <button 
            onClick={() => console.log("Action completed")}
            className="group flex flex-col items-center justify-center space-y-2 p-4 rounded-xl border-2 border-transparent transition-all duration-300 hover:border-orange-500/30"
          >
            <div className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 rounded-full group-hover:border-orange-500 transition-all duration-300">
              <svg className="w-6 h-6 fill-gray-400 group-hover:fill-orange-500 transition-colors duration-300" viewBox="0 0 24 24">
                <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8c-.45-.83-.7-1.79-.7-2.8 0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z"/>
              </svg>
            </div>
            <span className="text-xs font-bold text-center text-gray-400 group-hover:text-orange-400 transition-colors duration-300 tracking-wide">
              {t('buttons.convert')}
            </span>
          </button>

          <button 
            onClick={() => setActiveTab("benefits")}
            className="group flex flex-col items-center justify-center space-y-2 p-4 rounded-xl border-2 border-transparent transition-all duration-300 hover:border-orange-500/30"
          >
            <div className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 rounded-full group-hover:border-orange-500 transition-all duration-300">
              <svg className="w-6 h-6 fill-gray-400 group-hover:fill-orange-500 transition-colors duration-300" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <span className="text-xs font-bold text-center text-gray-400 group-hover:text-orange-400 transition-colors duration-300 tracking-wide">
              {t('navigation.benefits')}
            </span>
          </button>
        </div>
      </div>

      {/* Cryptocurrency Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-4">
          <h3 className={`font-semibold text-lg transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {t('titles.cryptocurrencies')}
          </h3>
          
          {/* Botão para sair do modo de edição */}
          {isEditMode && (
            <button
              onClick={exitEditMode}
              className="px-3 py-1 bg-orange-500 hover:bg-orange-600 text-black text-sm font-medium rounded-full transition-all duration-300"
            >
              Concluir
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-5 gap-2 px-1">
          {walletData?.cryptos?.map((crypto, index) => (
            <div
              key={`${crypto.symbol}-${index}`}
              draggable={isEditMode && !crypto.isPinned}
              onDragStart={(e) => handleDragStart(index, e)}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              onClick={(e) => {                if (!isEditMode) {                  e.preventDefault();                  e.stopPropagation();                  console.log(`CLICK DETECTADO - Navegando para: ${crypto.symbol}`);                  setLocation(`/currency/${crypto.symbol.toLowerCase()}`);                }              }}
              className={`relative transition-all duration-300 cursor-pointer ${
                isEditMode ? 'crypto-edit-mode' : ''
              } ${
                isDragging && draggedIndex === index ? 'crypto-dragging' : ''
              } ${
                isEditMode && !isDragging ? 'crypto-wave' : ''
              } ${crypto.isPinned ? 'order-first' : ''}`}
            >
              {/* Delete button - only visible in edit mode */}
              {isEditMode && !crypto.isPinned && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteCrypto(index);
                  }}
                  className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center z-20 transition-all duration-300 shadow-lg crypto-delete-button"
                >
                  <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24">
                    <path d="M19,13H5V11H19V13Z"/>
                  </svg>
                </button>
              )}
              
              {/* Pin indicator */}
              {crypto.isPinned && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center z-10">
                  <svg className="w-2.5 h-2.5 fill-white" viewBox="0 0 24 24">
                    <path d="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12Z"/>
                  </svg>
                </div>
              )}
              
              {/* Drag indicator - only visible in edit mode */}
              {isEditMode && !crypto.isPinned && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center z-10">
                  <svg className="w-2.5 h-2.5 fill-white" viewBox="0 0 24 24">
                    <path d="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"/>
                  </svg>
                </div>
              )}
              
              <button
                onClick={() => {
                  if (!isEditMode) {
                    console.log(`Navegando para página da moeda: ${crypto.symbol}`);
                    setLocation(`/currency/${crypto.symbol.toLowerCase()}`);
                  }
                }}
                className={`w-full text-center transition-all duration-300 p-2 rounded-xl ${
                  !isEditMode ? 'hover:scale-[1.02] active:scale-95 hover:shadow-lg hover:shadow-orange-500/20 hover:bg-gradient-to-br hover:from-orange-500/10 hover:to-yellow-500/10' : 'cursor-move'
                } ${
                  isEditMode ? 'transform-gpu will-change-transform' : ''
                }`}
                style={{
                  transform: isEditMode ? 'translateZ(0)' : undefined,
                  backfaceVisibility: 'hidden'
                }}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 border-2 transition-all duration-300 ${
                  isEditMode ? 'border-orange-500/60 shadow-lg' : 'border-white/80'
                }`}>
                  <div className={`w-full h-full rounded-full flex items-center justify-center text-white font-bold text-sm transition-all duration-300 ${
                    crypto.symbol === "BTC" ? "bg-orange-500" :
                    crypto.symbol === "ETH" ? "bg-blue-600" :
                    crypto.symbol === "USDT" ? "bg-green-600" :
                    crypto.symbol === "SOL" ? "bg-purple-600" :
                    crypto.symbol === "USDC" ? "bg-blue-500" :
                    "bg-gray-500"
                  } ${
                    isEditMode ? 'shadow-lg' : ''
                  }`}>
                    {crypto.symbol}
                  </div>
                </div>
                <div className={`font-semibold text-sm text-white transition-all duration-300 ${
                  isEditMode ? 'opacity-80' : ''
                }`}>
                  {crypto?.amount < 1 ? crypto?.amount?.toFixed(4) : crypto?.amount?.toFixed(2)}
                </div>
                <div className={`text-xs text-white transition-all duration-300 ${
                  isEditMode ? 'opacity-60' : 'opacity-80'
                }`}>
                  {crypto?.symbol || '---'}
                </div>
              </button>
            </div>
          ))}
        </div>
        

      </div>

      {/* Elegant Recent Activity */}
      <div className="space-y-2 px-4">
        <div className="flex items-center justify-between py-2">
          <h3 className={`font-semibold text-lg transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {t('titles.recentActivity')}
          </h3>
          <button 
            onClick={() => setLocation('/transaction-history')}
            className={`text-sm transition-colors hover:underline ${
              isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'
            }`}
          >
            {t('labels.viewHistory')}
          </button>
        </div>
        <div className="space-y-1.5">
          {recentTransactions.slice(0, 4).map((tx) => (
            <button
              key={tx.id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log("NAVEGANDO PARA TRANSAÇÃO:", tx.merchant);
                const transactionData = encodeURIComponent(JSON.stringify(tx));
                setLocation(`/transaction-details?data=${transactionData}`);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-lg transition-all duration-200 text-left ${
                isDarkMode 
                  ? 'hover:bg-white/5' 
                  : 'hover:bg-black/5'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <div className={`w-8 h-8 flex items-center justify-center transition-all duration-200 ${
                  isDarkMode ? 'text-white/70' : 'text-black/70'
                }`}>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    {tx.merchant === "Netflix" ? (
                      <path d="M5.398 0v.006c3.028 8.556 5.37 15.175 8.348 23.596 2.344.058 4.85.398 4.854.398-2.8-7.924-5.923-16.747-8.487-24zm8.489 0v9.63L18.6 22.951c-.043-7.86-.004-15.71.002-22.95zM5.398 1.05V24c2.873-.086 5.81-.406 8.487-.507V1.05z"/>
                    ) : tx.merchant === "Spotify Premium" ? (
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z"/>
                    ) : tx.merchant === "McDonald's" ? (
                      <path d="M21.8 12.025c0 .84-2.726 5.618-3.466 6.632-.74 1.012-1.235 1.748-2.675 1.748s-1.935-.736-2.675-1.748S9.518 12.865 9.518 12.025c0-.84.74-1.52 1.653-1.52s1.653.68 1.653 1.52zm-15.118 0c0 .84 2.726 5.618 3.466 6.632.74 1.012 1.235 1.748 2.675 1.748s1.935-.736 2.675-1.748 3.466-5.792 3.466-6.632c0-.84-.74-1.52-1.653-1.52s-1.653.68-1.653 1.52z"/>
                    ) : tx.merchant === "Apple Store" ? (
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    ) : tx.merchant === "Amazon Prime" ? (
                      <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.99.638-2.54 1.204-4.62 1.687-2.073.48-4.16.72-6.257.72-3.908 0-7.448-.955-10.623-2.88-.151-.09-.218-.194-.218-.312 0-.06.03-.134.09-.21l.05-.078zm14.036-11.748c.684-.442 1.23-1.16 1.23-2.16 0-1.554-1.007-2.845-2.845-2.845-.684 0-1.277.273-1.688.715-.41.442-.547 1.007-.547 1.554 0 1.007.684 1.415 1.277 1.415.137 0 .273-.027.41-.082.547-.218.82-.547.82-1.007 0-.273-.137-.41-.273-.41-.027 0-.055.027-.082.027-.027 0-.055-.027-.055-.055 0-.082.082-.137.192-.137.192 0 .383.164.383.41 0 .547-.41.957-1.007 1.007-.41.027-.82-.137-1.092-.41-.273-.273-.41-.684-.41-1.092 0-.684.41-1.277 1.092-1.688.684-.41 1.415-.41 2.16 0 .82.41 1.277 1.23 1.277 2.16 0 1.277-.684 2.16-1.823 2.845l-.684.41c-.41.273-.684.684-.684 1.23v.273c0 .082.055.137.137.137h.41c.082 0 .137-.055.137-.137v-.273c0-.41.192-.684.547-.957l.82-.547z"/>
                    ) : tx.merchant === "Uber" ? (
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.182c5.427 0 9.818 4.391 9.818 9.818S17.427 21.818 12 21.818 2.182 17.427 2.182 12 6.573 2.182 12 2.182zM12 6.545c-.6 0-1.091.491-1.091 1.091v4.364c0 .6.491 1.091 1.091 1.091s1.091-.491 1.091-1.091V7.636c0-.6-.491-1.091-1.091-1.091zm0 8.727c-.6 0-1.091.491-1.091 1.091s.491 1.091 1.091 1.091 1.091-.491 1.091-1.091-.491-1.091-1.091-1.091z"/>
                    ) : tx.type === "Depósito" ? (
                      <path d="M12 3l-8 8h6v8h4v-8h6l-8-8z"/>
                    ) : (
                      <path d="M7 14l5-5 5 5z"/>
                    )}
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className={`font-medium text-sm truncate transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {tx.merchant}
                  </div>
                  <div className={`text-xs transition-colors ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {tx.time} • {tx.category}
                  </div>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={`font-semibold text-sm ${tx.usdAmount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {tx.usdAmount > 0 ? '+' : ''}{selectedCurrencyData?.symbol}{Math.abs(convertUSDToSelectedCurrency(tx.usdAmount)).toFixed(2)}
                </div>
                <div className={`text-xs transition-colors ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {tx.status}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCardsContent = () => (
      <div className="space-y-6 pb-20">
        {/* Clean Header with Minimal Add Button */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <h2 className={`text-2xl font-bold transition-colors mb-1 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {t('titles.myCards')}
            </h2>
            <p className={`text-sm transition-colors ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {t('labels.manageCards')}
            </p>
          </div>
          
          {/* Enhanced Add Button */}
          <div className="relative">
            <button 
              onClick={() => setLocation('/add-card')}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-orange-500/25' 
                  : 'bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-orange-500/25'
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
            </button>


          </div>
        </div>

        {/* BurgerCard Premium Display - 3D Flip Card */}
        <div className={`flip-card w-full ${showCardNumbers ? 'flipped' : ''}`}>
          <div className="flip-card-inner">
            


            {/* Card Front - Bitcoin Theme Design */}
            <div className={`flip-card-front bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 border border-orange-300 text-white overflow-hidden relative shadow-2xl transition-all duration-300 ${
              isCardBlocked ? 'opacity-60 grayscale' : ''
            }`}>
              <div className="p-6 h-full">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  {/* Top Section - Bitcoin Logo */}
                  <div className="flex justify-between items-start">
                    <div className="text-white font-bold text-lg flex items-center space-x-2">
                      <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.5 8.5a1 1 0 0 1-1 1h-1v1h1a1 1 0 0 1 0 2h-1v1.5a1 1 0 0 1-2 0V13h-2v1.5a1 1 0 0 1-2 0V13h-1a1 1 0 0 1 0-2h1v-2h-1a1 1 0 0 1 0-2h1V5.5a1 1 0 0 1 2 0V7h2V5.5a1 1 0 0 1 2 0V7h1a1 1 0 0 1 1 1v.5zm-3 0v.5h-2v-2h1.5a.5.5 0 0 1 .5.5v1zm0 3v1h-2v-2h1.5a.5.5 0 0 1 .5.5z"/>
                      </svg>
                      <span>BITCOIN</span>
                    </div>
                    {/* Lightning bolts */}
                    <div className="flex space-x-2">
                      <svg className="w-5 h-5 text-yellow-300" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7 2v11h3v9l7-12h-4l3-8z"/>
                      </svg>
                      <svg className="w-4 h-4 text-yellow-200" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7 2v11h3v9l7-12h-4l3-8z"/>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Center - Card Number (minimal) */}
                  <div className="text-center">
                    <div className="font-mono text-xl text-white tracking-[0.3em] font-light">
                      •••• 2344
                    </div>
                  </div>
                  
                  {/* Bottom Section - BurgerCard Logo */}
                  <div className="text-center">
                    <div className="text-white font-bold text-sm uppercase tracking-[0.2em]">
                      BURGERCARD
                    </div>
                  </div>
                </div>
                
                {/* Lightning Background Effects */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute top-8 right-16 w-16 h-0.5 bg-yellow-300/30 rotate-12"></div>
                  <div className="absolute bottom-12 left-8 w-12 h-0.5 bg-yellow-200/20 -rotate-12"></div>
                  <div className="absolute top-1/3 left-4 w-8 h-0.5 bg-yellow-400/25 rotate-45"></div>
                  <div className="absolute bottom-1/3 right-4 w-10 h-0.5 bg-yellow-300/20 -rotate-45"></div>
                  
                  {/* Bitcoin pattern */}
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-32 border border-white/5 rounded-full"></div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-24 border border-white/5 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Card Back - Professional Full Details */}
            <div className={`flip-card-back bg-gradient-to-br from-gray-900 via-gray-800 to-black border border-gray-700 text-white overflow-hidden relative shadow-2xl transition-all duration-300 ${
              isCardBlocked ? 'opacity-60 grayscale' : ''
            }`}>
              <div className="p-6 h-full">
                <div className="relative z-10 h-full flex flex-col">
                  {/* Magnetic Stripe */}
                  <div className="w-full h-8 bg-gradient-to-r from-gray-700 via-black to-gray-700 mb-4 rounded-sm">
                    <div className="w-full h-full bg-gradient-to-r from-gray-600 via-gray-900 to-gray-600 rounded-sm border border-gray-600"></div>
                  </div>
                  
                  {/* CVV Section */}
                  <div className="bg-white text-black p-3 rounded mb-4">
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-gray-600 uppercase tracking-wide">CVV</div>
                      <div className="text-lg font-mono font-bold">157</div>
                    </div>
                  </div>
                  
                  {/* Card Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-white/60 uppercase tracking-wider mb-1">Card Number</div>
                        <div className="text-sm font-mono text-white tracking-wider">5432 1098 7654 2344</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs text-white/60 uppercase tracking-wider mb-1">Expires</div>
                          <div className="text-sm font-mono text-white">12/28</div>
                        </div>
                        <div>
                          <div className="text-xs text-white/60 uppercase tracking-wider mb-1">Type</div>
                          <div className="text-sm text-white">DEBIT</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Bottom Section */}
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-orange-400 text-xs font-bold uppercase tracking-widest">BURGERCARD</div>
                        <div className="text-xs text-white/60">Issued by BurgerBank</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-white/60 mb-1">24/7 Support</div>
                        <div className="text-xs text-white font-mono">+55 11 9999-9999</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Security Features Background */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-2 right-2 text-xs text-white/20 transform rotate-45">SECURE</div>
                  <div className="absolute bottom-2 left-2 text-xs text-white/20 transform -rotate-45">PROTECTED</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card Actions - Clean Grid */}
        <div className="px-4 py-1">
          <div className="grid grid-cols-4 gap-3 max-w-xs mx-auto">
            <button 
              onClick={() => handleViewCard(1)}
              className="group flex flex-col items-center justify-center space-y-1.5 p-3 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                  isDarkMode ? 'fill-white' : 'fill-black'
                }`} viewBox="0 0 24 24">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                </svg>
              </div>
              <span className="text-xs font-medium text-center text-white transition-opacity duration-300 group-hover:opacity-80">
                {showCardNumbers ? 'Ocultar' : 'Ver'}
              </span>
            </button>
            
            <button 
              onClick={handleBlockCard}
              className="group flex flex-col items-center justify-center space-y-1.5 p-3 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                {isCardBlocked ? (
                  <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                    isDarkMode ? 'fill-white' : 'fill-black'
                  }`} viewBox="0 0 24 24">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
                  </svg>
                ) : (
                  <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                    isDarkMode ? 'fill-white' : 'fill-black'
                  }`} viewBox="0 0 24 24">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM12 3c1.66 0 3 1.34 3 3v2H9V6c0-1.66 1.34-3 3-3zm6 17H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
                  </svg>
                )}
              </div>
              <span className="text-xs font-medium text-center text-white transition-opacity duration-300 group-hover:opacity-80">
                {isCardBlocked ? 'Ativo' : 'Bloquear'}
              </span>
            </button>
            
            <button 
              onClick={() => console.log("Action completed")}
              className="group flex flex-col items-center justify-center space-y-1.5 p-3 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                  isDarkMode ? 'fill-white' : 'fill-black'
                }`} viewBox="0 0 24 24">
                  <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
                </svg>
              </div>
              <span className="text-xs font-medium text-center text-white transition-opacity duration-300 group-hover:opacity-80">
                Limites
              </span>
            </button>
            
            <button 
              onClick={() => console.log("Action completed")}
              className="group flex flex-col items-center justify-center space-y-1.5 p-3 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                <svg className={`w-5 h-5 transition-opacity duration-300 group-hover:opacity-80 ${
                  isDarkMode ? 'fill-white' : 'fill-black'
                }`} viewBox="0 0 24 24">
                  <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
                </svg>
              </div>
              <span className="text-xs font-medium text-center text-white transition-opacity duration-300 group-hover:opacity-80">
                Config
              </span>
            </button>
          </div>
        </div>





        {/* Recent Transactions */}
        <Card className={`transition-all duration-500 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-zinc-900/80 to-zinc-800/60 border border-zinc-700/30 backdrop-blur-md' 
            : 'bg-gradient-to-br from-white/90 to-gray-50/70 border border-gray-200/50 backdrop-blur-md'
        }`}>
          <CardHeader className="pb-3">
            <CardTitle className={`flex items-center space-x-2 transition-colors text-lg ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <span className="text-xl">📈</span>
              <span>{t('titles.recentActivity')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {recentTransactions.slice(0, 4).map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-xl transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/5">
                <div className="flex items-center space-x-3">
                  {getCompanyIcon(transaction.merchant, transaction.type)}
                  <div>
                    <div className={`font-medium text-sm transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {transaction.merchant}
                    </div>
                    <div className={`text-xs transition-colors ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {transaction.time} • {transaction.status}
                    </div>
                  </div>
                </div>
                <div className={`text-sm font-semibold ${
                  transaction.amount > 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
  );

  const renderBenefitsContent = () => (
    <div className="space-y-6">
      {/* Cashback Card */}
      <Card className="bg-gradient-to-r from-green-600 to-green-500 border-0 text-white">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="text-sm font-medium mb-2">Cashback Total</div>
            <div className="text-3xl font-bold mb-1">$247.80</div>
            <div className="text-white/80">Este mês: +$47.20</div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-2">🎯</div>
            <div className="font-semibold text-white">Ranking</div>
            <div className="text-sm text-gray-400">Top 40%</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4 text-center">
            <div className="text-2xl mb-2">⭐</div>
            <div className="font-semibold text-white">Nível</div>
            <div className="text-sm text-gray-400">Gold</div>
          </CardContent>
        </Card>
      </div>

      {/* Rewards */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-white">Recompensas Disponíveis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-zinc-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">🍔</div>
              <div>
                <div className="font-semibold text-white">Burger Grátis</div>
                <div className="text-sm text-gray-400">McDonald's</div>
              </div>
            </div>
            <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-black">
              Resgatar
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 bg-zinc-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">☕</div>
              <div>
                <div className="font-semibold text-white">Café Premium</div>
                <div className="text-sm text-gray-400">Starbucks</div>
              </div>
            </div>
            <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-black">
              Resgatar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderProfileContent = () => (
    <div className="space-y-6">
      {/* Enhanced Profile Header */}
      <div className={`p-6 rounded-2xl backdrop-blur-md border transition-all duration-500 ${
        isDarkMode 
          ? 'bg-zinc-800/30 border-zinc-700/20' 
          : 'bg-white/50 border-gray-200/20'
      }`}>
        <div className="text-center space-y-6">
          {/* Avatar with gradient border */}
          <div className="relative mx-auto w-24 h-24">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 p-1">
              <div className="w-full h-full bg-gradient-to-br from-orange-600 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-xl">
                {user.username[0].toUpperCase()}
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-4 border-white dark:border-zinc-800">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"/>
              </svg>
            </div>
          </div>
          
          {/* User Info */}
          <div className="space-y-2">
            <h1 className={`text-2xl font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {user.username}
            </h1>
            <div className={`text-sm font-medium px-3 py-1 rounded-lg inline-block ${
              isDarkMode 
                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' 
                : 'bg-orange-100 text-orange-600 border border-orange-200'
            }`}>
              Burger ID: {generateBurgerID(user.id)}
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className={`text-sm font-medium ${
                isDarkMode ? 'text-green-400' : 'text-green-600'
              }`}>
                {t('status.verified')} • {t('status.online')}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-3">
            <button
              onClick={handleQRGenerate}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-medium rounded-2xl transition-all duration-300 shadow-lg hover:shadow-orange-500/25"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,11H5V13H3V11M11,5H13V9H11V5M9,11H13V15H11V13H9V11M15,5H17V7H19V5H21V7H19V9H21V11H19V9H17V11H15V9H13V7H15V5M19,19H21V21H19V19M21,13H19V15H21V13M21,17H19V19H21V17M3,21H5V19H7V21H9V19H7V17H9V15H7V17H5V15H3V17H5V19H3V21M3,9H5V7H7V5H3V9M9,3H7V5H9V3M13,3H11V5H13V3M17,3H15V5H17V3M21,3H19V5H21V3Z"/>
              </svg>
              <span>{t('buttons.shareQR')}</span>
            </button>
            <button
              onClick={() => console.log("Editando perfil...")}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 border ${
                isDarkMode 
                  ? 'bg-zinc-800/50 border-zinc-700/50 text-white hover:bg-zinc-800/70' 
                  : 'bg-white/60 border-gray-200/50 text-gray-900 hover:bg-white/80'
              }`}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"/>
              </svg>
              <span>{t('buttons.editProfile')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Language Selection */}
      <div className={`p-6 rounded-2xl backdrop-blur-md border transition-all duration-500 ${
        isDarkMode 
          ? 'bg-zinc-800/30 border-zinc-700/20' 
          : 'bg-white/50 border-gray-200/20'
      }`}>
        <div className="mb-6">
          <h2 className={`flex items-center space-x-3 text-lg font-bold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12,2C6.486,2,2,6.486,2,12s4.486,10,10,10s10-4.486,10-10S17.514,2,12,2z M12,20c-4.411,0-8-3.589-8-8s3.589-8,8-8s8,3.589,8,8S16.411,20,12,20z"/>
                <path d="M12,6c-1.654,0-3,1.346-3,3v1h6V9C15,7.346,13.654,6,12,6z M11,10v-1c0-0.552,0.448-1,1-1s1,0.448,1,1v1H11z"/>
                <path d="M7,10h1v8H7V10z M10,10h1v8h-1V10z M13,10h1v8h-1V10z M16,10h1v8h-1V10z"/>
              </svg>
            </div>
            <span>
              {i18n.language === 'pt-BR' ? 'Idioma' : 
               i18n.language === 'en-US' ? 'Language' : 
               'Idioma'}
            </span>
          </h2>
        </div>
        
        <div className="flex space-x-2">
            {[
              { 
                code: 'pt-BR', 
                name: 'PT', 
                fullName: 'Português',
                flagType: 'brazil'
              },
              { 
                code: 'en-US', 
                name: 'EN', 
                fullName: 'English',
                flagType: 'usa'
              },
              { 
                code: 'es-ES', 
                name: 'ES', 
                fullName: 'Español',
                flagType: 'spain'
              }
            ].map((lang) => (
              <Button 
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                variant="ghost"
                className={`flex-1 h-20 p-3 transition-all duration-300 hover:scale-105 rounded-xl ${
                  i18n.language === lang.code
                    ? 'bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border-2 border-yellow-500/50 shadow-lg' 
                    : isDarkMode 
                      ? 'border border-zinc-600/50 hover:bg-zinc-800/50 hover:border-zinc-500' 
                      : 'border border-gray-300/50 hover:bg-gray-100/50 hover:border-gray-400'
                }`}
              >
                <div className="flex flex-col items-center space-y-2">
                  {/* Custom CSS Flag */}
                  <div className="w-10 h-6 rounded-sm overflow-hidden shadow-lg border border-gray-300/30">
                    {lang.flagType === 'brazil' && (
                      <div className="w-full h-full bg-green-600 flex items-center justify-center relative">
                        <div className="w-8 h-4 bg-yellow-400 transform rotate-45 absolute"></div>
                        <div className="w-4 h-4 bg-blue-600 rounded-full z-10 relative"></div>
                      </div>
                    )}
                    {lang.flagType === 'usa' && (
                      <div className="w-full h-full flex flex-col">
                        <div className="w-full h-1 bg-red-600"></div>
                        <div className="w-full h-1 bg-white"></div>
                        <div className="w-full h-1 bg-red-600"></div>
                        <div className="w-full h-1 bg-white"></div>
                        <div className="w-full h-1 bg-red-600"></div>
                        <div className="w-full h-1 bg-white"></div>
                        <div className="absolute top-0 left-0 w-4 h-3 bg-blue-700 flex items-center justify-center">
                          <div className="text-white text-xs">★</div>
                        </div>
                      </div>
                    )}
                    {lang.flagType === 'spain' && (
                      <div className="w-full h-full flex flex-col">
                        <div className="w-full h-2 bg-red-600"></div>
                        <div className="w-full h-2 bg-yellow-400"></div>
                        <div className="w-full h-2 bg-red-600"></div>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-center">
                    <div className={`font-bold text-sm transition-colors ${
                      i18n.language === lang.code 
                        ? 'text-yellow-400' 
                        : isDarkMode 
                          ? 'text-white' 
                          : 'text-gray-900'
                    }`}>
                      {lang.name}
                    </div>
                    <div className={`text-xs transition-colors ${
                      i18n.language === lang.code 
                        ? 'text-yellow-300' 
                        : isDarkMode 
                          ? 'text-gray-400' 
                          : 'text-gray-600'
                    }`}>
                      {lang.fullName}
                    </div>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className={`p-6 rounded-2xl backdrop-blur-md border transition-all duration-500 ${
        isDarkMode 
          ? 'bg-zinc-800/30 border-zinc-700/20' 
          : 'bg-white/50 border-gray-200/20'
      }`}>
        <div className="mb-6">
          <h2 className={`flex items-center space-x-3 text-lg font-bold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z"/>
              </svg>
            </div>
            <span>{t('titles.settings')}</span>
          </h2>
        </div>

        <div className="space-y-4">
          {[
            { 
              key: 'notifications', 
              label: t('titles.notifications'), 
              description: 'Receber alertas e atualizações',
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21"/>
                </svg>
              ),
              color: 'from-blue-500 to-blue-600'
            },
            { 
              key: 'biometry', 
              label: t('biometry'), 
              description: 'Desbloquear com impressão digital',
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.81,4.47C17.73,4.47 17.65,4.45 17.58,4.41C15.66,3.42 14,3.42 12.34,4.41C12.26,4.45 12.18,4.47 12.1,4.47C10.32,4.47 8.54,5.54 8.54,9.1V10.91C8.54,14.47 10.32,15.54 12.1,15.54C12.18,15.54 12.26,15.56 12.34,15.6C14,16.58 15.66,16.58 17.32,15.6C17.4,15.56 17.48,15.54 17.56,15.54C19.34,15.54 21.12,14.47 21.12,10.91V9.1C21.12,5.54 19.34,4.47 17.81,4.47M19.78,9.1V10.91C19.78,13.71 18.61,14.2 17.56,14.2C17.56,14.2 17.78,13.86 17.78,12.22V9.1C17.78,5.54 16,4.47 14.22,4.47C14.14,4.47 14.06,4.45 13.98,4.41C14.54,4.18 15.14,4.08 15.78,4.08C17.32,4.08 19.78,5.15 19.78,9.1Z"/>
                </svg>
              ),
              color: 'from-green-500 to-green-600'
            },
            { 
              key: 'darkMode', 
              label: t('darkMode'), 
              description: isDarkMode ? 'Modo escuro ativo' : 'Modo claro ativo',
              icon: isDarkMode ? (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.4 6.35,17.41C9.37,20.43 14,20.54 17.33,17.97Z"/>
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8M12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31L23.31,12L20,8.69Z"/>
                </svg>
              ),
              color: isDarkMode ? 'from-indigo-500 to-purple-600' : 'from-yellow-400 to-orange-500'
            }
          ].map((setting) => (
            <div key={setting.key} className={`p-4 rounded-2xl transition-all duration-300 border ${
              isDarkMode 
                ? 'bg-zinc-800/20 border-zinc-700/30 hover:bg-zinc-800/40' 
                : 'bg-white/40 border-gray-200/30 hover:bg-white/60'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${setting.color} flex items-center justify-center text-white shadow-lg`}>
                    {setting.icon}
                  </div>
                  <div>
                    <div className={`font-semibold transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {setting.label}
                    </div>
                    <div className={`text-sm transition-colors ${
                      isDarkMode ? 'text-zinc-400' : 'text-gray-600'
                    }`}>
                      {setting.description}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => toggleSetting(setting.key as keyof typeof settings)}
                  className={`w-16 h-8 rounded-full transition-all duration-300 p-1 shadow-lg ${
                    settings[setting.key as keyof typeof settings] 
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600' 
                      : isDarkMode 
                        ? 'bg-zinc-700' 
                        : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${
                    settings[setting.key as keyof typeof settings] ? 'translate-x-8' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => console.log("Privacidade e segurança")}
          className={`p-6 rounded-2xl backdrop-blur-md border transition-all duration-300 hover:scale-105 ${
            isDarkMode 
              ? 'bg-zinc-800/30 border-zinc-700/20 hover:bg-zinc-800/50' 
              : 'bg-white/50 border-gray-200/20 hover:bg-white/70'
          }`}
        >
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11.5H16.5V18H7.5V11.5H9.2V10C9.2,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.5,8.7 10.5,10V11.5H13.5V10C13.5,8.7 12.8,8.2 12,8.2Z"/>
              </svg>
            </div>
            <div>
              <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {t('privacy')}
              </h3>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-gray-600'}`}>
                Segurança e dados
              </p>
            </div>
          </div>
        </button>
        
        <button
          onClick={() => console.log("Atividades e histórico")}
          className={`p-6 rounded-2xl backdrop-blur-md border transition-all duration-300 hover:scale-105 ${
            isDarkMode 
              ? 'bg-zinc-800/30 border-zinc-700/20 hover:bg-zinc-800/50' 
              : 'bg-white/50 border-gray-200/20 hover:bg-white/70'
          }`}
        >
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z"/>
              </svg>
            </div>
            <div>
              <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {t('activities')}
              </h3>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-gray-600'}`}>
                Relatórios e análises
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Logout Button */}
      <div className="pt-4">
        <button
          onClick={onLogout}
          className={`w-full p-4 rounded-2xl backdrop-blur-md border transition-all duration-300 hover:scale-[1.02] ${
            isDarkMode 
              ? 'bg-red-950/20 border-red-900/30 hover:bg-red-950/40 text-red-400' 
              : 'bg-red-50/60 border-red-200/30 hover:bg-red-50/80 text-red-600'
          }`}
        >
          <div className="flex items-center justify-center space-x-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16,17V14H9V10H16V7L21,12L16,17M14,2A2,2 0 0,1 16,4V6H14V4H5V20H14V18H16V20A2,2 0 0,1 14,22H5A2,2 0 0,1 3,20V4A2,2 0 0,1 5,2H14Z"/>
            </svg>
            <span className="font-semibold">Sair da conta</span>
          </div>
        </button>
      </div>
    </div>
  );

  const renderBitHubContent = () => (
    <div className="space-y-4">
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-white">{t('titles.bithub')}</CardTitle>
          <CardDescription className="text-gray-400">
            {t('titles.bithubDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Grid de Opções */}
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => console.log("Action completed")}
              className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50 hover:bg-zinc-700/30 transition-colors text-left"
            >
              <svg className="w-6 h-6 mb-2 fill-white" viewBox="0 0 24 24">
                <path d="M18,8c0-3.31-2.69-6-6-6S6,4.69,6,8v2c-1.1,0-2,0.9-2,2v8c0,1.1,0.9,2,2,2h12c1.1,0,2-0.9,2-2v-8 c0-1.1-0.9-2-2-2V8z M9,8c0-1.66,1.34-3,3-3s3,1.34,3,3v2H9V8z"/>
              </svg>
              <div className="text-white font-medium">{t('titles.security')}</div>
              <div className="text-xs text-gray-400">{t('features.2fa')}</div>
            </button>
            
            <button 
              onClick={() => console.log("Action completed")}
              className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50 hover:bg-zinc-700/30 transition-colors text-left"
            >
              <svg className="w-6 h-6 mb-2 fill-white" viewBox="0 0 24 24">
                <path d="M12,2A10.5,10.5 0 0,0 1.5,12.5C1.5,18.54 6.46,23.5 12.5,23.5H16V21.5H12.5A8.5,8.5 0 0,1 4,13A8.5,8.5 0 0,1 12.5,4.5A8.5,8.5 0 0,1 21,13V15.5A2.5,2.5 0 0,1 18.5,18A2.5,2.5 0 0,1 16,15.5V13A4.5,4.5 0 0,0 11.5,8.5A4.5,4.5 0 0,0 7,13A4.5,4.5 0 0,0 11.5,17.5H16.5A4.5,4.5 0 0,0 21,13V12.5A10.5,10.5 0 0,0 12,2M11.5,15.5A2.5,2.5 0 0,1 9,13A2.5,2.5 0 0,1 11.5,10.5A2.5,2.5 0 0,1 14,13A2.5,2.5 0 0,1 11.5,15.5Z"/>
              </svg>
              <div className="text-white font-medium">{t('titles.notifications')}</div>
              <div className="text-xs text-gray-400">{t('features.alerts')}</div>
            </button>
            
            <button 
              onClick={() => console.log("Action completed")}
              className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50 hover:bg-zinc-700/30 transition-colors text-left"
            >
              <svg className="w-6 h-6 mb-2 fill-white" viewBox="0 0 24 24">
                <path d="M3,13H5V18H3V13M7,10H9V18H7V10M11,6H13V18H11V6M15,8H17V18H15V8M19,3H21V18H19V3M2,20V22H22V20H2Z"/>
              </svg>
              <div className="text-white font-medium">{t('titles.analytics')}</div>
              <div className="text-xs text-gray-400">{t('features.portfolio')}</div>
            </button>
            
            <button 
              onClick={() => console.log("Action completed")}
              className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50 hover:bg-zinc-700/30 transition-colors text-left"
            >
              <svg className="w-6 h-6 mb-2 fill-white" viewBox="0 0 24 24">
                <path d="M16.36,14C16.44,13.34 16.5,12.68 16.5,12C16.5,11.32 16.44,10.66 16.36,10H19.74C19.9,10.64 20,11.31 20,12C20,12.69 19.9,13.36 19.74,14M14.59,19.56C15.19,18.45 15.65,17.25 15.97,16H18.92C17.96,17.65 16.43,18.93 14.59,19.56M14.34,14H9.66C9.56,13.34 9.5,12.68 9.5,12C9.5,11.32 9.56,10.65 9.66,10H14.34C14.43,10.65 14.5,11.32 14.5,12C14.5,12.68 14.43,13.34 14.34,14M12,19.96C11.17,18.76 10.5,17.43 10.09,16H13.91C13.5,17.43 12.83,18.76 12,19.96M8,8H5.08C6.03,6.34 7.57,5.06 9.4,4.44C8.8,5.55 8.35,6.75 8,8M5.08,16H8C8.35,17.25 8.8,18.45 9.4,19.56C7.57,18.93 6.03,17.65 5.08,16M4.26,14C4.1,13.36 4,12.69 4,12C4,11.31 4.1,10.64 4.26,10H7.64C7.56,10.66 7.5,11.32 7.5,12C7.5,12.68 7.56,13.34 7.64,14M12,4.03C12.83,5.23 13.5,6.57 13.91,8H10.09C10.5,6.57 11.17,5.23 12,4.03M18.92,8H15.97C15.65,6.75 15.19,5.55 14.59,4.44C16.43,5.07 17.96,6.34 18.92,8M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
              </svg>
              <div className="text-white font-medium">{t('titles.api')}</div>
              <div className="text-xs text-gray-400">{t('features.webhooks')}</div>
            </button>
            
            <button 
              onClick={() => setActiveTab("cards")}
              className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50 hover:bg-zinc-700/30 transition-colors text-left"
            >
              <svg className="w-6 h-6 mb-2 fill-orange-500" viewBox="0 0 24 24">
                <path d="M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4M20,18H4V12H20V18M20,8H4V6H20V8Z"/>
              </svg>
              <div className="text-white font-medium">{t('titles.cards')}</div>
              <div className="text-xs text-gray-400">{t('features.virtual')}</div>
            </button>
            
            <button 
              onClick={() => console.log("Action completed")}
              className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50 hover:bg-zinc-700/30 transition-colors text-left"
            >
              <svg className="w-6 h-6 mb-2 fill-white" viewBox="0 0 24 24">
                <path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.22,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.22,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/>
              </svg>
              <div className="text-white font-medium">{t('titles.generalSettings')}</div>
              <div className="text-xs text-gray-400">{t('features.advanced')}</div>
            </button>
          </div>

          {/* Status do Sistema */}
          <div className="p-4 bg-green-900/20 border border-green-700/50 rounded-xl">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-medium">{t('status.operational')}</span>
            </div>
            <div className="text-sm text-gray-300">
              {t('status.allServicesRunning')}
            </div>
          </div>

          {/* Ações Rápidas */}
          <div className="space-y-2">
            <Button 
              onClick={handleQRGenerate}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
            >
              {t('buttons.generateQR')}
            </Button>
            <Button 
              onClick={handleBackup}
              variant="outline" 
              className="w-full border-zinc-600 text-white hover:bg-zinc-800"
            >
              {t('buttons.backupWallet')}
            </Button>
            <Button 
              onClick={handleSupport}
              variant="outline" 
              className="w-full border-red-600 text-red-400 hover:bg-red-900/20"
            >
              {t('buttons.support')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Home content with draggable widgets system
  const renderHomeContent = () => (
    <div className="space-y-6">
      {/* Draggable Widget System */}
      <div className="space-y-6">
        {widgetOrder.map((widgetId, index) => (
          <div key={widgetId} className="space-y-4">
            {widgetId === 'balance' && <BalanceWidget widgetId={widgetId} />}
            {widgetId === 'actions' && <ActionsWidget widgetId={widgetId} />}
            {widgetId === 'cryptocurrencies' && <CryptocurrencyWidget widgetId={widgetId} />}
            {widgetId === 'recent-activity' && <RecentActivityWidget widgetId={widgetId} />}
          </div>
        ))}
      </div>

      {/* Widget Edit Mode Controls */}
      {isWidgetEditMode && (
        <div className="fixed bottom-20 left-4 right-4 z-50">
          <div className={`w-full max-w-sm mx-auto p-4 rounded-xl backdrop-blur-md border transition-all duration-300 ${
            isDarkMode 
              ? 'bg-zinc-900/90 border-zinc-700/50' 
              : 'bg-white/90 border-gray-200/50'
          }`}>
            <div className="flex justify-between items-center space-x-3">
              <button
                onClick={confirmWidgetEditMode}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-all duration-300 text-sm font-medium"
              >
                Confirmar
              </button>
              <button
                onClick={cancelWidgetEditMode}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-all duration-300 text-sm font-medium"
              >
                Cancelar
              </button>
            </div>
            <div className={`text-xs text-center mt-2 transition-colors ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Arraste os widgets para reorganizar
            </div>
          </div>
        </div>
      )}

      {/* Crypto Edit Mode Controls */}
      {isCryptoEditMode && (
        <div className="fixed bottom-20 left-4 right-4 z-50">
          <div className={`w-full max-w-sm mx-auto p-4 rounded-xl backdrop-blur-md border transition-all duration-300 ${
            isDarkMode 
              ? 'bg-zinc-900/90 border-zinc-700/50' 
              : 'bg-white/90 border-gray-200/50'
          }`}>
            <div className="flex justify-between items-center space-x-3">
              <button
                onClick={confirmCryptoEditMode}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-all duration-300 text-sm font-medium"
              >
                Confirmar
              </button>
              <button
                onClick={cancelCryptoEditMode}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-all duration-300 text-sm font-medium"
              >
                Cancelar
              </button>
            </div>
            <div className={`text-xs text-center mt-2 transition-colors ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Arraste as moedas para reorganizar
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCurrentContent = () => {
    switch (activeTab) {
      case "home":
        return renderHomeContent();
      case "cards":
        return renderCardsContent();
      case "benefits":
        return renderBenefitsContent();
      case "profile":
        return renderProfileContent();
      case "bithub":
        return renderBitHubContent();
      default:
        return renderHomeContent();
    }
  };



  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-black via-zinc-900 to-black text-white' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'
    }`}>
      {/* Menu Lateral Compacto & Clean */}
      <div className={`fixed top-0 left-0 h-full w-64 z-50 transition-all duration-300 ease-in-out transform ${
        showSideMenu ? 'translate-x-0' : '-translate-x-full'
      } ${
        isDarkMode 
          ? 'bg-zinc-900/95 border-r border-zinc-800' 
          : 'bg-white/98 border-r border-gray-200'
      }`}>
        <div className="p-6 h-full overflow-y-auto">
          {/* Header Compacto */}
          <div className="flex justify-between items-center mb-8">
            <div className={`text-xl font-bold tracking-tight transition-colors ${
              isDarkMode ? 'text-white' : 'text-black'
            }`}>
              <span>Burger</span><span className="text-orange-500">Pay</span>
            </div>
            <button
              onClick={() => setShowSideMenu(false)}
              className={`p-2 rounded-lg transition-all duration-300 active:scale-95 ${
                isDarkMode ? 'hover:bg-white/10' : 'hover:bg-black/5'
              }`}
            >
              <svg className={`w-5 h-5 transition-colors ${
                isDarkMode ? 'fill-white' : 'fill-black'
              }`} viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"/>
              </svg>
            </button>
          </div>

          {/* Menu Clean & Adaptativo */}
          <div className="space-y-6">
            {/* Navegação Principal */}
            <div>
              <h3 className={`text-xs font-bold mb-4 uppercase tracking-wider transition-colors ${
                isDarkMode ? 'text-white/60' : 'text-black/60'
              }`}>
{t('titles.navigation') || 'Navegação'}
              </h3>
              <div className="space-y-1">
                {[
                  { id: "home", label: t('navigation.home'), icon: "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z" },
                  { id: "cards", label: t('navigation.cards'), icon: "M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4M20,18H4V12H20V18M20,8H4V6H20V8Z" },
                  { id: "benefits", label: t('navigation.benefits'), icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
                  { id: "profile", label: t('titles.profile'), icon: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }
                ].map(nav => (
                  <button
                    key={nav.id}
                    onClick={() => {
                      setActiveTab(nav.id);
                      setShowSideMenu(false);
                    }}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 text-left group ${
                      activeTab === nav.id
                        ? 'bg-orange-500/10 border border-orange-500/20'
                        : isDarkMode 
                          ? 'hover:bg-zinc-800/50'
                          : 'hover:bg-gray-100/60'
                    }`}
                  >
                    <div className={`w-6 h-6 flex items-center justify-center transition-colors ${
                      activeTab === nav.id 
                        ? 'text-orange-500' 
                        : isDarkMode 
                          ? 'text-zinc-400 group-hover:text-orange-400'
                          : 'text-gray-600 group-hover:text-orange-500'
                    }`}>
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d={nav.icon}/>
                      </svg>
                    </div>
                    <span className={`font-medium text-sm transition-colors ${
                      activeTab === nav.id 
                        ? 'text-orange-500' 
                        : isDarkMode 
                          ? 'text-zinc-300 group-hover:text-orange-400'
                          : 'text-gray-700 group-hover:text-orange-500'
                    }`}>
                      {nav.label}
                    </span>
                  </button>
                ))}
                
                {/* Histórico separado */}
                <button
                  onClick={() => {
                    setLocation("/history");
                    setShowSideMenu(false);
                  }}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 text-left group ${
                    isDarkMode 
                      ? 'hover:bg-zinc-800/50'
                      : 'hover:bg-gray-100/60'
                  }`}
                >
                  <div className={`w-6 h-6 flex items-center justify-center transition-colors ${
                    isDarkMode 
                      ? 'text-zinc-400 group-hover:text-orange-400'
                      : 'text-gray-600 group-hover:text-orange-500'
                  }`}>
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M13,3A9,9 0 0,0 4,12H1L4.89,15.89L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3Z"/>
                    </svg>
                  </div>
                  <span className={`font-medium text-sm transition-colors ${
                    isDarkMode 
                      ? 'text-zinc-300 group-hover:text-orange-400'
                      : 'text-gray-700 group-hover:text-orange-500'
                  }`}>
{t('labels.viewHistory') || 'Histórico'}
                  </span>
                </button>
              </div>
            </div>

            {/* Personalização */}
            <div>
              <h3 className={`text-xs font-bold mb-4 uppercase tracking-wider transition-colors ${
                isDarkMode ? 'text-white/60' : 'text-black/60'
              }`}>
{t('titles.customization') || 'Personalização'}
              </h3>
              <div className="space-y-1">
                

                <button
                  onClick={() => {
                    enterCryptoEditMode();
                    setShowSideMenu(false);
                  }}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 text-left group ${
                    isDarkMode 
                      ? 'hover:bg-zinc-800/50'
                      : 'hover:bg-gray-100/60'
                  }`}
                >
                  <div className={`w-6 h-6 flex items-center justify-center transition-colors ${
                    isDarkMode 
                      ? 'text-zinc-400 group-hover:text-orange-400'
                      : 'text-gray-600 group-hover:text-orange-500'
                  }`}>
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-1.399 2.573-3.036 2.777l.605 2.426-1.478.37-.59-2.364c-.389.097-.787.189-1.184.276l.594 2.379-1.478.37-.605-2.426c-.319.073-.633.145-.931.213v.004l-2.039.51-.393-1.569s1.085-.248 1.063-.264c.593-.148.7-.541.682-.852l-.682-2.733c.041-.01.093-.025.151-.048l-.152.037-.956-3.835c-.073-.18-.258-.449-.673-.347.015-.022-1.063.266-1.063.266l-.733-1.683 1.926-.481c.357-.09.708-.184 1.053-.273l-.608-2.44 1.478-.37.605 2.426c.404-.092.819-.177 1.227-.257l-.603-2.415 1.478-.37.608 2.438c2.529-.479 4.281-.285 5.054 1.983.623 1.823-.032 2.876-1.349 3.563.958.221 1.68.849 1.874 2.142z"/>
                    </svg>
                  </div>
                  <span className={`font-medium text-sm transition-colors ${
                    isDarkMode 
                      ? 'text-zinc-300 group-hover:text-orange-400'
                      : 'text-gray-700 group-hover:text-orange-500'
                  }`}>
{t('titles.manageCurrencies') || 'Gerenciar Moedas'}
                  </span>
                </button>
              </div>
            </div>

            {/* Sistema */}
            <div>
              <h3 className={`text-xs font-bold mb-4 uppercase tracking-wider transition-colors ${
                isDarkMode ? 'text-white/60' : 'text-black/60'
              }`}>
{t('titles.system') || 'Sistema'}
              </h3>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    setIsDarkMode(!isDarkMode);
                    setShowSideMenu(false);
                  }}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 text-left group ${
                    isDarkMode 
                      ? 'hover:bg-zinc-800/50'
                      : 'hover:bg-gray-100/60'
                  }`}
                >
                  <div className={`w-6 h-6 flex items-center justify-center transition-colors ${
                    isDarkMode 
                      ? 'text-zinc-400 group-hover:text-orange-400'
                      : 'text-gray-600 group-hover:text-orange-500'
                  }`}>
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      {isDarkMode ? (
                        <path d="M12,18C11.11,18 10.26,17.8 9.5,17.45C11.56,16.5 13,14.42 13,12C13,9.58 11.56,7.5 9.5,6.55C10.26,6.2 11.11,6 12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31L23.31,12L20,8.69Z"/>
                      ) : (
                        <path d="M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8M12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31L23.31,12L20,8.69Z"/>
                      )}
                    </svg>
                  </div>
                  <span className={`font-medium text-sm transition-colors ${
                    isDarkMode 
                      ? 'text-zinc-300 group-hover:text-orange-400'
                      : 'text-gray-700 group-hover:text-orange-500'
                  }`}>
{isDarkMode ? (t('titles.lightMode') || 'Modo Claro') : (t('darkMode') || 'Modo Escuro')}
                  </span>
                </button>
              </div>
            </div>
          </div>


        </div>
      </div>
      {/* Overlay quando menu está aberto */}
      {showSideMenu && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setShowSideMenu(false)}
        />
      )}
      {/* Header Fixo */}
      <div className={`fixed top-0 left-0 right-0 z-30 p-4 backdrop-blur-md transition-all duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 border-b border-zinc-700/50' 
          : 'bg-gradient-to-r from-white via-gray-50 to-white border-b border-gray-200/50'
      }`}>
        <div className="w-full max-w-sm mx-auto relative h-12 flex items-center">
          {/* Left side controls */}
          <div className="absolute left-0 flex items-center">
            <button 
              onClick={() => setShowSideMenu(true)}
              className="transition-all duration-300 hover:scale-110 p-1"
            >
              <svg className={`w-5 h-5 transition-colors ${isDarkMode ? 'fill-white/70 hover:fill-white' : 'fill-black/60 hover:fill-black'}`} viewBox="0 0 24 24">
                <path d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z"/>
              </svg>
            </button>
          </div>
          
          {/* Center logo - absolutely centered */}
          <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center">
            <div className="text-xl font-bold tracking-tight whitespace-nowrap">
              <span className="transition-colors text-white text-[25px]">Burger</span>
              <span className="text-orange-500 text-[25px]">Pay</span>
            </div>
          </div>
          
          {/* Right side controls */}
          <div className="absolute right-0 flex items-center space-x-3">
            {/* Language Selector - Bandeira minimizada com texto nas opções */}
            <div className="relative">
              <select
                value={i18n.language}
                onChange={(e) => changeLanguage(e.target.value)}
                className={`text-base w-10 h-8 cursor-pointer bg-transparent border-0 appearance-none text-center opacity-0 absolute inset-0 z-10 ${
                  isDarkMode 
                    ? 'hover:bg-zinc-800/40' 
                    : 'hover:bg-gray-100/40'
                } rounded-lg transition-all duration-200`}
              >
                <option value="pt-BR">🇧🇷 PT</option>
                <option value="en-US">🇺🇸 EN</option>
                <option value="es-ES">🇪🇸 ES</option>
                <option value="it-IT">🇮🇹 IT</option>
                <option value="fr-FR">🇫🇷 FR</option>
              </select>
              <div className={`w-10 h-8 flex items-center justify-center text-base cursor-pointer ${
                isDarkMode 
                  ? 'hover:bg-zinc-800/40' 
                  : 'hover:bg-gray-100/40'
              } rounded-lg transition-all duration-200 pointer-events-none`}>
                {getCurrentFlag()}
              </div>
            </div>
            
            <button 
              onClick={onLogout} 
              className="transition-all duration-300 hover:scale-110 p-1"
            >
              <svg className={`w-4 h-4 transition-colors ${isDarkMode ? 'fill-white/70 hover:fill-white' : 'fill-black/60 hover:fill-black'}`} viewBox="0 0 24 24">
                <path d="M16 17V14H9V10H16V7L21 12L16 17M14 2A2 2 0 0 1 16 4V6H14V4H5V20H14V18H16V20A2 2 0 0 1 14 22H5A2 2 0 0 1 3 20V4A2 2 0 0 1 5 2H14Z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Main Content com padding para header e footer */}
      <div className="pt-20 pb-24">
        <div className="w-full max-w-sm mx-auto px-4 mt-[15px] mb-[15px]">
          {renderCurrentContent()}
        </div>
      </div>
      {/* Premium Bottom Navigation */}
      <div className={`fixed bottom-0 left-0 right-0 backdrop-blur-md transition-all duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-t from-zinc-900 via-zinc-900/95 to-zinc-900/90 border-t border-zinc-700/50' 
          : 'bg-gradient-to-t from-white via-white/95 to-white/90 border-t border-gray-200/50'
      }`}>
        <div className="w-full flex justify-center">
          <div className="w-full max-w-sm px-4 py-3">
            <div className="flex justify-around items-center">
              {[
                { id: "home", label: t('navigation.home'), icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/>
                  </svg>
                )},
                { id: "cards", label: t('navigation.cards'), icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4M20,18H4V12H20V18M20,8H4V6H20V8Z"/>
                  </svg>
                )},
                { id: "benefits", label: t('navigation.benefits'), icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5,16L3,5H1V3H4L6,14H18.5L19.96,8H8.75L9.25,6H21.96L20,16H5Z"/>
                  </svg>
                )},
                { id: "bithub", label: t('navigation.hub'), icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.36,14C16.44,13.34 16.5,12.68 16.5,12C16.5,11.32 16.44,10.66 16.36,10H19.74C19.9,10.64 20,11.31 20,12C20,12.69 19.9,13.36 19.74,14M14.59,19.56C15.19,18.45 15.65,17.25 15.97,16H18.92C17.96,17.65 16.43,18.93 14.59,19.56M14.34,14H9.66C9.56,13.34 9.5,12.68 9.5,12C9.5,11.32 9.56,10.65 9.66,10H14.34C14.43,10.65 14.5,11.32 14.5,12C14.5,12.68 14.43,13.34 14.34,14M12,19.96C11.17,18.76 10.5,17.43 10.09,16H13.91C13.5,17.43 12.83,18.76 12,19.96M8,8H5.08C6.03,6.34 7.57,5.06 9.4,4.44C8.8,5.55 8.35,6.75 8,8M5.08,16H8C8.35,17.25 8.8,18.45 9.4,19.56C7.57,18.93 6.03,17.65 5.08,16M4.26,14C4.1,13.36 4,12.69 4,12C4,11.31 4.1,10.64 4.26,10H7.64C7.56,10.66 7.5,11.32 7.5,12C7.5,12.68 7.56,13.34 7.64,14M12,4.03C12.83,5.23 13.5,6.57 13.91,8H10.09C10.5,6.57 11.17,5.23 12,4.03M18.92,8H15.97C15.65,6.75 15.19,5.55 14.59,4.44C16.43,5.07 17.96,6.34 18.92,8M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
                  </svg>
                )}
              ].map(nav => (
                <button
                  key={nav.id}
                  onClick={() => setActiveTab(nav.id)}
                  className={`flex flex-col items-center space-y-1 px-4 py-2 rounded-2xl transition-all duration-300 ${
                    activeTab === nav.id
                      ? "text-orange-500 bg-transparent"
                      : "text-gray-400 hover:text-orange-400"
                  }`}
                >
                  <div className="text-lg">{nav.icon}</div>
                  <span className="text-xs font-medium">{nav.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* BinancePay Modals */}
      <Dialog open={showDepositModal} onOpenChange={setShowDepositModal}>
        <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-white">Depositar via BinancePay</DialogTitle>

          </DialogHeader>
          <BinancePayDeposit
            userId={user.id}
            onSuccess={() => {
              // Optionally refresh wallet data here
              console.log("Deposit order created successfully");
            }}
            onClose={() => setShowDepositModal(false)}
          />
        </DialogContent>
      </Dialog>
      <Dialog open={showReceiveModal} onOpenChange={setShowReceiveModal}>
        <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-white">Receber via BinancePay</DialogTitle>

          </DialogHeader>
          <BinancePayReceive
            userId={user.id}
            onSuccess={() => {
              // Optionally refresh wallet data here
              console.log("Receive order created successfully");
            }}
            onClose={() => setShowReceiveModal(false)}
          />
        </DialogContent>
      </Dialog>
      {/* Transaction History Modal */}
      <Dialog open={showHistoryModal} onOpenChange={setShowHistoryModal}>
        <DialogContent className={`sm:max-w-md transition-all duration-500 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-zinc-900/95 to-zinc-800/95 border border-zinc-700/50 backdrop-blur-md' 
            : 'bg-gradient-to-br from-white/95 to-gray-50/95 border border-gray-200/50 backdrop-blur-md'
        }`}>
          <DialogHeader>
            <DialogTitle className={`transition-colors ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Histórico de Transações
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-zinc-800/30 border-zinc-700/30' 
                  : 'bg-white/50 border-gray-200/30'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    tx.type === "Depósito" ? "bg-green-500/20 border border-green-500/30" : 
                    tx.type === "Envio" ? "bg-red-500/20 border border-red-500/30" : 
                    tx.type === "Conversão" ? "bg-blue-500/20 border border-blue-500/30" : "bg-yellow-500/20 border border-yellow-500/30"
                  }`}>
                    <span className={`text-xs ${
                      tx.type === "Depósito" ? "text-green-400" : 
                      tx.type === "Envio" ? "text-red-400" : 
                      tx.type === "Conversão" ? "text-blue-400" : "text-yellow-400"
                    }`}>
                      {tx.type === "Depósito" ? "↓" : 
                       tx.type === "Envio" ? "↑" : 
                       tx.type === "Conversão" ? "⟲" : "↓"}
                    </span>
                  </div>
                  <div>
                    <div className={`font-medium text-sm transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {tx.type}
                    </div>
                    <div className={`text-xs transition-colors ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {tx.time}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold text-sm ${tx.usdAmount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.usdAmount > 0 ? '+' : ''}{selectedCurrencyData?.symbol}{Math.abs(convertUSDToSelectedCurrency(tx.usdAmount)).toFixed(2)}
                  </div>
                  <div className={`text-xs transition-colors ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Concluído
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="pt-4">
            <Button 
              onClick={() => setShowHistoryModal(false)}
              className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-medium"
            >
              Fechar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      {/* Cryptocurrency Individual Modal */}
      <Dialog open={showCryptoModal} onOpenChange={setShowCryptoModal}>
        <DialogContent className={`sm:max-w-md transition-all duration-500 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-zinc-900/95 to-zinc-800/95 border border-zinc-700/50 backdrop-blur-md' 
            : 'bg-gradient-to-br from-white/95 to-gray-50/95 border border-gray-200/50 backdrop-blur-md'
        }`}>
          <DialogHeader>
            <DialogTitle className={`transition-colors ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {selectedCrypto?.symbol} - {selectedCrypto?.name || selectedCrypto?.symbol}
            </DialogTitle>
            <DialogDescription className={`transition-colors ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Gerencie sua carteira de {selectedCrypto?.symbol}
            </DialogDescription>
          </DialogHeader>
          
          {selectedCrypto && (
            <div className="space-y-6">
              {/* Crypto Icon and Balance */}
              <div className="text-center space-y-4">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg overflow-hidden">
                  {selectedCrypto.symbol === "BTC" ? (
                    <div className="w-full h-full bg-orange-500 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12 fill-white" viewBox="0 0 24 24">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-1.399 2.573-3.036 2.777l.605 2.426-1.478.37-.59-2.364c-.389.097-.787.189-1.184.276l.594 2.379-1.478.37-.605-2.426c-.319.073-.633.145-.931.213v.004l-2.039.51-.393-1.569s1.085-.248 1.063-.264c.593-.148.7-.541.682-.852l-.682-2.733c.041-.01.093-.025.151-.048l-.152.037-.956-3.835c-.073-.18-.258-.449-.673-.347.015-.022-1.063.266-1.063.266l-.733-1.683 1.926-.481c.357-.09.708-.184 1.053-.273l-.608-2.44 1.478-.37.605 2.426c.404-.092.819-.177 1.227-.257l-.603-2.415 1.478-.37.608 2.438c2.529-.479 4.281-.285 5.054 1.983.623 1.823-.032 2.876-1.349 3.563.958.221 1.68.849 1.874 2.142z"/>
                      </svg>
                    </div>
                  ) : selectedCrypto.symbol === "ETH" ? (
                    <div className="w-full h-full bg-blue-600 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12 fill-white" viewBox="0 0 24 24">
                        <path d="M12 0L5.5 12.25l6.5 3.75 6.5-3.75L12 0z"/>
                        <path d="M5.5 13.5L12 24l6.5-10.5L12 17 5.5 13.5z"/>
                      </svg>
                    </div>
                  ) : selectedCrypto.symbol === "USDT" ? (
                    <div className="w-full h-full bg-green-600 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12 fill-white" viewBox="0 0 24 24">
                        <path d="M12 24C5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12-5.373 12-12 12zm-1.5-16.5h3v1.5h-3v-1.5zm-3 3h9v1.5H7.5V10.5zm0 3h9V15H7.5v-1.5z"/>
                        <circle cx="12" cy="12" r="2"/>
                      </svg>
                    </div>
                  ) : selectedCrypto.symbol === "SOL" ? (
                    <div className="w-full h-full bg-gradient-to-br from-purple-600 via-blue-500 to-green-400 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12 fill-white" viewBox="0 0 24 24">
                        <path d="M21.67 11.42L19.24 8.99c-.23-.23-.59-.23-.82 0l-5.08 5.08-5.08-5.08c-.23-.23-.59-.23-.82 0L5.01 11.42c-.23.23-.23.59 0 .82l2.43 2.43c.23.23.59.23.82 0l5.08-5.08 5.08 5.08c.23.23.59.23.82 0l2.43-2.43c.23-.23.23-.59 0-.82z"/>
                      </svg>
                    </div>
                  ) : selectedCrypto.symbol === "USDC" ? (
                    <div className="w-full h-full bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12 fill-white" viewBox="0 0 24 24">
                        <path d="M12 24C5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12-5.373 12-12 12z"/>
                        <path d="M9 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0z" fill="#2775CA"/>
                        <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 1.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" fill="white"/>
                      </svg>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                      {selectedCrypto.symbol}
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <div className={`text-3xl font-bold transition-colors ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {selectedCrypto.amount < 1 ? selectedCrypto.amount.toFixed(6) : selectedCrypto.amount.toFixed(4)} {selectedCrypto.symbol}
                  </div>
                  <div className={`text-lg transition-colors ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    ≈ ${(selectedCrypto.amount * (selectedCrypto.symbol === 'BTC' ? 45000 : selectedCrypto.symbol === 'ETH' ? 2500 : selectedCrypto.symbol === 'SOL' ? 100 : 1)).toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  onClick={() => {
                    console.log("Action completed")
                    setShowCryptoModal(false);
                  }}
                  className="h-12 bg-black hover:bg-gray-800 text-white border border-orange-500 transition-all duration-300"
                >
                  <svg className="w-4 h-4 mr-2 fill-orange-500" viewBox="0 0 24 24">
                    <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                  </svg>
                  Depositar
                </Button>
                
                <Button 
                  onClick={() => {
                    console.log("Action completed")
                    setShowCryptoModal(false);
                  }}
                  className="h-12 bg-black hover:bg-gray-800 text-white border border-orange-500 transition-all duration-300"
                >
                  <svg className="w-4 h-4 mr-2 fill-orange-500" viewBox="0 0 24 24">
                    <path d="M2,21L23,12L2,3V10L17,12L2,14V21Z"/>
                  </svg>
                  Enviar
                </Button>
                
                <Button 
                  onClick={() => {
                    console.log("Action completed")
                    setShowCryptoModal(false);
                  }}
                  className="h-12 bg-black hover:bg-gray-800 text-white border border-orange-500 transition-all duration-300"
                >
                  <svg className="w-4 h-4 mr-2 fill-orange-500" viewBox="0 0 24 24">
                    <path d="M12,4V1L8,5L12,9V6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12H4A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z"/>
                  </svg>
                  Trocar
                </Button>
                
                <Button 
                  onClick={() => {
                    console.log("Action completed")
                  }}
                  className="h-12 bg-orange-500 hover:bg-orange-600 text-black border-0 transition-all duration-300"
                >
                  <svg className="w-4 h-4 mr-2 fill-black" viewBox="0 0 24 24">
                    <path d="M3,13H5V18H3V13M7,10H9V18H7V10M11,6H13V18H11V6M15,8H17V18H15V8M19,3H21V18H19V3M2,20V22H22V20H2Z"/>
                  </svg>
                  Histórico
                </Button>
              </div>

              {/* Close Button */}
              <div className="pt-4 border-t">
                <Button 
                  onClick={() => setShowCryptoModal(false)}
                  variant="outline"
                  className={`w-full transition-all duration-300 ${
                    isDarkMode 
                      ? 'border-zinc-600/50 text-white hover:bg-zinc-800/50' 
                      : 'border-gray-300/50 text-gray-900 hover:bg-gray-100/50'
                  }`}
                >
                  Fechar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      {/* Transaction Details Modal */}
      <Dialog open={showTransactionModal} onOpenChange={setShowTransactionModal}>
        <DialogContent className={`sm:max-w-md transition-all duration-500 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-zinc-900/95 to-zinc-800/95 border border-zinc-700/50 backdrop-blur-md' 
            : 'bg-gradient-to-br from-white/95 to-gray-50/95 border border-gray-200/50 backdrop-blur-md'
        }`}>
          {selectedTransaction && (
            <>
              <DialogHeader>
                <div className="flex items-center space-x-4">
                  <div className={`w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center transition-all duration-300 ${
                    selectedTransaction.merchant === "Netflix" ? "bg-red-600 text-white shadow-red-500/30" :
                    selectedTransaction.merchant === "Spotify Premium" ? "bg-green-500 text-white shadow-green-500/30" :
                    selectedTransaction.merchant === "McDonald's" ? "bg-yellow-400 text-red-800 shadow-yellow-400/30" :
                    selectedTransaction.merchant === "Apple Store" ? "bg-gray-900 text-white shadow-gray-900/30" :
                    selectedTransaction.merchant === "Amazon Prime" ? "bg-orange-500 text-white shadow-orange-500/30" :
                    selectedTransaction.merchant === "Uber" ? "bg-black text-white shadow-black/30" :
                    selectedTransaction.type === "Depósito" ? "bg-gradient-to-br from-green-500 to-green-600 text-white shadow-green-500/25" : 
                    "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-blue-500/25"
                  }`}>
                    {getCompanyIcon(selectedTransaction.merchant, selectedTransaction.type)}
                  </div>
                  <div>
                    <DialogTitle className={`text-xl font-bold transition-colors ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {selectedTransaction.merchant}
                    </DialogTitle>
                    <div className={`text-sm transition-colors ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {selectedTransaction.description}
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                {/* Transaction Amount */}
                <div className="text-center py-6">
                  <div className={`text-4xl font-bold mb-2 ${selectedTransaction.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {selectedTransaction.amount > 0 ? '+' : ''}{selectedCurrencyData?.symbol}{Math.abs(convertUSDToSelectedCurrency(selectedTransaction.usdAmount)).toFixed(2)}
                  </div>
                  <div className={`text-lg transition-colors ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {selectedTransaction.originalCurrency !== 'USD' && (
                      <>≈ ${Math.abs(selectedTransaction.usdAmount).toFixed(2)} USD</>
                    )}
                  </div>
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mt-2 ${
                    selectedTransaction.status === 'Concluído' 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  }`}>
                    ✓ {selectedTransaction.status}
                  </div>
                </div>

                {/* Transaction Details */}
                <div className="space-y-4">
                  <div className={`p-4 rounded-xl border transition-all ${
                    isDarkMode 
                      ? 'bg-zinc-800/30 border-zinc-700/30' 
                      : 'bg-white/50 border-gray-200/30'
                  }`}>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className={`font-medium transition-colors ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Data e Hora
                        </div>
                        <div className={`transition-colors ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {selectedTransaction.fullDate}
                        </div>
                      </div>
                      <div>
                        <div className={`font-medium transition-colors ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          ID da Transação
                        </div>
                        <div className={`transition-colors font-mono text-xs ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {selectedTransaction.transactionId}
                        </div>
                      </div>
                      <div>
                        <div className={`font-medium transition-colors ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Método de Pagamento
                        </div>
                        <div className={`transition-colors ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {selectedTransaction.paymentMethod}
                        </div>
                      </div>
                      <div>
                        <div className={`font-medium transition-colors ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Cartão Utilizado
                        </div>
                        <div className={`transition-colors ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {selectedTransaction.cardUsed}
                        </div>
                      </div>
                      <div>
                        <div className={`font-medium transition-colors ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Local
                        </div>
                        <div className={`transition-colors ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {selectedTransaction.location}
                        </div>
                      </div>
                      <div>
                        <div className={`font-medium transition-colors ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Categoria
                        </div>
                        <div className={`transition-colors ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {selectedTransaction.category}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Exchange Rate and Fees (if applicable) */}
                  {(selectedTransaction.exchangeRate || selectedTransaction.fees > 0 || selectedTransaction.cryptoAmount) && (
                    <div className={`p-4 rounded-xl border transition-all ${
                      isDarkMode 
                        ? 'bg-zinc-800/30 border-zinc-700/30' 
                        : 'bg-white/50 border-gray-200/30'
                    }`}>
                      <div className={`text-sm font-medium mb-3 transition-colors ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        Detalhes da Conversão
                      </div>
                      <div className="space-y-2 text-sm">
                        {selectedTransaction.exchangeRate && (
                          <div className="flex justify-between">
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              Taxa de Câmbio
                            </span>
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              {selectedTransaction.exchangeRate}
                            </span>
                          </div>
                        )}
                        {selectedTransaction.cryptoAmount && (
                          <div className="flex justify-between">
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              Valor Original
                            </span>
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              {selectedTransaction.cryptoAmount}
                            </span>
                          </div>
                        )}
                        {selectedTransaction.fees > 0 && (
                          <div className="flex justify-between">
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              Taxa de Serviço
                            </span>
                            <span className={`transition-colors ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              ${selectedTransaction.fees.toFixed(2)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    onClick={() => {
                      console.log("Refunding transaction:", selectedTransaction.transactionId);
                      setShowTransactionModal(false);
                    }}
                    variant="outline"
                    className={`transition-all duration-300 ${
                      isDarkMode 
                        ? 'border-red-600/50 text-red-400 hover:bg-red-900/20 hover:border-red-500' 
                        : 'border-red-500/50 text-red-600 hover:bg-red-50 hover:border-red-400'
                    }`}
                    disabled={selectedTransaction.type === "Depósito"}
                  >
                    Contestar
                  </Button>
                  <Button 
                    onClick={() => setShowTransactionModal(false)}
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-medium transition-all duration-300"
                  >
                    Fechar
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      {/* Purchase History Page */}
      {showPurchaseHistory && (
        <div className="fixed inset-0 z-50 bg-black">
          <PurchaseHistory onBack={() => setShowPurchaseHistory(false)} />
        </div>
      )}
    </div>
  );
}