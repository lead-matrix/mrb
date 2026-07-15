import React, { createContext, useContext, useState, useEffect } from 'react';
import { LocalCMSProvider } from './localProvider';
import type { CMSProvider } from './index';
import type {
  HeroData,
  StatData,
  TestimonialData,
  ProjectData,
  PlaybookData,
  TimelineData,
  ClientLogoData,
  NowEntry,
  TechStackItem,
  ValueMatrixItem,
  OperatingPrinciple,
  SiteSettings,
  AnalyticsData
} from '../types/cms';

interface CMSContextType {
  hero: HeroData | null;
  stats: StatData[];
  testimonials: TestimonialData[];
  projects: ProjectData[];
  playbooks: PlaybookData[];
  timeline: TimelineData[];
  logos: ClientLogoData[];
  nowEntries: NowEntry[];
  techStack: TechStackItem[];
  valueMatrix: ValueMatrixItem[];
  principles: OperatingPrinciple[];
  settings: SiteSettings | null;
  analytics: AnalyticsData | null;
  isLoading: boolean;
  
  // Update functions
  updateHero: (data: HeroData) => Promise<void>;
  updateStats: (data: StatData[]) => Promise<void>;
  updateTestimonials: (data: TestimonialData[]) => Promise<void>;
  updateProjects: (data: ProjectData[]) => Promise<void>;
  updatePlaybooks: (data: PlaybookData[]) => Promise<void>;
  updateTimeline: (data: TimelineData[]) => Promise<void>;
  updateLogos: (data: ClientLogoData[]) => Promise<void>;
  updateNowEntries: (data: NowEntry[]) => Promise<void>;
  updateTechStack: (data: TechStackItem[]) => Promise<void>;
  updateValueMatrix: (data: ValueMatrixItem[]) => Promise<void>;
  updatePrinciples: (data: OperatingPrinciple[]) => Promise<void>;
  updateSettings: (data: SiteSettings) => Promise<void>;
  updateAnalytics: (data: AnalyticsData) => Promise<void>;
  
  // Custom queries
  verifyProjectPassword: (projectId: string, code: string) => Promise<boolean>;
  refreshCMS: () => Promise<void>;
}

const CMSContext = createContext<CMSContextType | null>(null);

const provider: CMSProvider = new LocalCMSProvider();

export const CMSContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hero, setHero] = useState<HeroData | null>(null);
  const [stats, setStats] = useState<StatData[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialData[]>([]);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [playbooks, setPlaybooks] = useState<PlaybookData[]>([]);
  const [timeline, setTimeline] = useState<TimelineData[]>([]);
  const [logos, setLogos] = useState<ClientLogoData[]>([]);
  const [nowEntries, setNowEntries] = useState<NowEntry[]>([]);
  const [techStack, setTechStack] = useState<TechStackItem[]>([]);
  const [valueMatrix, setValueMatrix] = useState<ValueMatrixItem[]>([]);
  const [principles, setPrinciples] = useState<OperatingPrinciple[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [
        heroRes,
        statsRes,
        testimonialsRes,
        projectsRes,
        playbooksRes,
        timelineRes,
        logosRes,
        nowRes,
        techRes,
        matrixRes,
        principlesRes,
        settingsRes,
        analyticsRes
      ] = await Promise.all([
        provider.getHero(),
        provider.getStats(),
        provider.getTestimonials(),
        provider.getProjects(),
        provider.getPlaybooks(),
        provider.getTimeline(),
        provider.getClientLogos(),
        provider.getNowEntries(),
        provider.getTechStack(),
        provider.getValueMatrix(),
        provider.getOperatingPrinciples(),
        provider.getSettings(),
        provider.getAnalytics()
      ]);

      setHero(heroRes);
      setStats(statsRes);
      setTestimonials(testimonialsRes);
      setProjects(projectsRes);
      setPlaybooks(playbooksRes);
      setTimeline(timelineRes);
      setLogos(logosRes);
      setNowEntries(nowRes);
      setTechStack(techRes);
      setValueMatrix(matrixRes);
      setPrinciples(principlesRes);
      setSettings(settingsRes);
      setAnalytics(analyticsRes);
    } catch (err) {
      console.error("Failed to load CMS data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateHero = async (data: HeroData) => {
    await provider.updateHero(data);
    setHero(data);
  };

  const updateStats = async (data: StatData[]) => {
    await provider.updateStats(data);
    setStats(data);
  };

  const updateTestimonials = async (data: TestimonialData[]) => {
    await provider.updateTestimonials(data);
    setTestimonials(data);
  };

  const updateProjects = async (data: ProjectData[]) => {
    await provider.updateProjects(data);
    setProjects(data);
  };

  const updatePlaybooks = async (data: PlaybookData[]) => {
    await provider.updatePlaybooks(data);
    setPlaybooks(data);
  };

  const updateTimeline = async (data: TimelineData[]) => {
    await provider.updateTimeline(data);
    setTimeline(data);
  };

  const updateLogos = async (data: ClientLogoData[]) => {
    await provider.updateClientLogos(data);
    setLogos(data);
  };

  const updateNowEntries = async (data: NowEntry[]) => {
    await provider.updateNowEntries(data);
    setNowEntries(data);
  };

  const updateTechStack = async (data: TechStackItem[]) => {
    await provider.updateTechStack(data);
    setTechStack(data);
  };

  const updateValueMatrix = async (data: ValueMatrixItem[]) => {
    await provider.updateValueMatrix(data);
    setValueMatrix(data);
  };

  const updatePrinciples = async (data: OperatingPrinciple[]) => {
    await provider.updateOperatingPrinciples(data);
    setPrinciples(data);
  };

  const updateSettings = async (data: SiteSettings) => {
    await provider.updateSettings(data);
    setSettings(data);
  };

  const updateAnalytics = async (data: AnalyticsData) => {
    await provider.updateAnalytics(data);
    setAnalytics(data);
  };

  const verifyProjectPassword = async (projectId: string, code: string) => {
    return await provider.verifyProjectPassword(projectId, code);
  };

  return (
    <CMSContext.Provider
      value={{
        hero,
        stats,
        testimonials,
        projects,
        playbooks,
        timeline,
        logos,
        nowEntries,
        techStack,
        valueMatrix,
        principles,
        settings,
        analytics,
        isLoading,
        updateHero,
        updateStats,
        updateTestimonials,
        updateProjects,
        updatePlaybooks,
        updateTimeline,
        updateLogos,
        updateNowEntries,
        updateTechStack,
        updateValueMatrix,
        updatePrinciples,
        updateSettings,
        updateAnalytics,
        verifyProjectPassword,
        refreshCMS: loadData
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSContextProvider');
  }
  return context;
};
