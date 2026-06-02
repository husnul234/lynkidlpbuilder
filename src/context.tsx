import React, { createContext, useContext, useState, useRef, useCallback } from 'react';

export const AppContext = createContext<any>(null);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentRoute, setCurrentRoute] = useState("dashboard"); // dashboard | builder
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);

  const [step, setStep] = useState(1);
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [price, setPrice] = useState("");
  const [ytUrl, setYtUrl] = useState("");
  const [orderUrl, setOrderUrl] = useState("");
  const [bonuses, setBonuses] = useState([""]); 
  const [errors, setErrors] = useState({ orderUrl: "", productDesc: "" });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [audience, setAudience] = useState("");
  const [coreMsg, setCoreMsg] = useState("");
  const [ctaType, setCtaType] = useState("WA");
  const [framework, setFramework] = useState("AIDA");

  const [categoryId, setCategoryId] = useState("edukasi");
  const [primaryColor, setPrimaryColor] = useState("#2563eb");
  const [accentColor, setAccentColor] = useState("#3b82f6");
  const [fontFamily, setFontFamily] = useState("Inter");

  const [viewTab, setViewTab] = useState("preview"); // preview | code
  const [isBuilderMode, setIsBuilderMode] = useState(true); 
  const [leftPanelTab, setLeftPanelTab] = useState("alat"); // alat | blok | tema | lapisan 
  
  const [blueprint, setBlueprint] = useState<any>(null);
  const [pageBlocks, setPageBlocks] = useState<any[]>([]); 
  const [selectedBlockId, setSelectedBlockId] = useState<string|null>(null); 
  const iframeRef = useRef(null);
  const [previewKey, setPreviewKey] = useState(0);

  const [loadingBp, setLoadingBp] = useState(false);
  const [loadingHtml, setLoadingHtml] = useState(false);
  const [improvingDesc, setImprovingDesc] = useState(false);
  const [error, setError] = useState<string|null>(null);
  const [codeCopied, setCodeCopied] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const loadingIntervalRef = useRef<any>(null);

  const stopLoadingCycle = useCallback(() => {
    if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
  }, []);

  const startLoadingCycle = useCallback((messages: string[]) => {
    stopLoadingCycle();
    setLoadingMsg(messages[0]);
    let i = 0;
    loadingIntervalRef.current = setInterval(() => {
      i++;
      if (i >= messages.length) stopLoadingCycle();
      else setLoadingMsg(messages[i]);
    }, 2500);
  }, [stopLoadingCycle]);

  const value = {
    currentRoute, setCurrentRoute, showNewProjectModal, setShowNewProjectModal,
    step, setStep, productName, setProductName, productDesc, setProductDesc,
    price, setPrice, ytUrl, setYtUrl, orderUrl, setOrderUrl, bonuses, setBonuses,
    errors, setErrors, fileInputRef, audience, setAudience, coreMsg, setCoreMsg,
    ctaType, setCtaType, framework, setFramework, categoryId, setCategoryId,
    primaryColor, setPrimaryColor, accentColor, setAccentColor, fontFamily, setFontFamily,
    viewTab, setViewTab, isBuilderMode, setIsBuilderMode, leftPanelTab, setLeftPanelTab,
    blueprint, setBlueprint, pageBlocks, setPageBlocks, selectedBlockId, setSelectedBlockId,
    iframeRef, previewKey, setPreviewKey, loadingBp, setLoadingBp, loadingHtml, setLoadingHtml,
    improvingDesc, setImprovingDesc, error, setError, codeCopied, setCodeCopied,
    loadingMsg, setLoadingMsg, stopLoadingCycle, startLoadingCycle
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
