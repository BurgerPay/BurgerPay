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
