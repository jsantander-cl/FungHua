import { useEffect, useState } from 'react';
import { AboutAndLocation } from './components/AboutAndLocation';
import { AdminPanelModal } from './components/AdminPanelModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuCatalog } from './components/MenuCatalog';
import { Navbar } from './components/Navbar';
import { RESTAURANT_CONFIG } from './config/restaurant.config';
import { menuRepository } from './services/menuRepository';

export default function App() {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [siteContent, setSiteContent] = useState(RESTAURANT_CONFIG.defaultSiteContent);
  const [loading, setLoading] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const [cats, menu, content] = await Promise.all([
          menuRepository.getCategories(),
          menuRepository.getMenuItems(),
          menuRepository.getSiteContent(),
        ]);

        if (!active) return;
        setCategories(cats);
        setItems(menu);
        setSiteContent(content);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, []);

  async function handleSaveItem(dish) {
    await menuRepository.saveMenuItem(dish);
    const updatedMenu = await menuRepository.getMenuItems();
    setItems(updatedMenu);
  }

  async function handleDeleteItem(dishId) {
    await menuRepository.deleteMenuItem(dishId);
    const updatedMenu = await menuRepository.getMenuItems();
    setItems(updatedMenu);
  }

  async function handleSaveSiteContent(updatedContent) {
    const saved = await menuRepository.saveSiteContent(updatedContent);
    setSiteContent(saved);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF7F2] text-sm font-medium text-stone-600">
        Cargando carta de Restaurant Fung Hua...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900">
      <Navbar onOpenAdmin={() => setAdminOpen(true)} />
      <main>
        <HeroSection siteContent={siteContent} />
        <MenuCatalog categories={categories} items={items} />
        <AboutAndLocation siteContent={siteContent} />
      </main>
      <Footer onOpenAdmin={() => setAdminOpen(true)} />

      <AdminPanelModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        categories={categories}
        items={items}
        siteContent={siteContent}
        onSaveItem={handleSaveItem}
        onDeleteItem={handleDeleteItem}
        onSaveSiteContent={handleSaveSiteContent}
        onUploadImage={menuRepository.uploadDishImage}
      />
    </div>
  );
}