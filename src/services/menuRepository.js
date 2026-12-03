import { RESTAURANT_CONFIG } from '../config/restaurant.config';
import { INITIAL_CATEGORIES, INITIAL_MENU_ITEMS } from '../data/initialMenuSeed';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const { storageKeys, defaultSiteContent } = RESTAURANT_CONFIG;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const menuRepository = {
  async getCategories() {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data?.length) {
        return data.map((row) => ({
          id: row.id,
          name: row.name,
          order: row.display_order,
        }));
      }
    }
    return readStorage(storageKeys.categories, INITIAL_CATEGORIES);
  },

  async getMenuItems() {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .order('name', { ascending: true });

      if (!error && data?.length) {
        return data.map((row) => ({
          id: row.id,
          categoryId: row.category_id,
          name: row.name,
          description: row.description || '',
          price: Number(row.price) || 0,
          tag: row.tag || '',
          featured: Boolean(row.featured),
          available: Boolean(row.available),
          imageUrl: row.image_url || '',
        }));
      }
    }
    return readStorage(storageKeys.menuItems, INITIAL_MENU_ITEMS);
  },

  async saveMenuItem(item) {
    if (isSupabaseConfigured && supabase) {
      const payload = {
        id: item.id,
        category_id: item.categoryId,
        name: item.name,
        description: item.description,
        price: Number(item.price),
        tag: item.tag,
        featured: Boolean(item.featured),
        available: Boolean(item.available),
        image_url: item.imageUrl,
      };

      const { error } = await supabase.from('menu_items').upsert(payload);
      if (error) throw error;
      return item;
    }

    const current = readStorage(storageKeys.menuItems, INITIAL_MENU_ITEMS);
    const exists = current.some((entry) => entry.id === item.id);
    const updated = exists
      ? current.map((entry) => (entry.id === item.id ? item : entry))
      : [item, ...current];

    writeStorage(storageKeys.menuItems, updated);
    return item;
  },

  async deleteMenuItem(itemId) {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('menu_items').delete().eq('id', itemId);
      if (error) throw error;
      return;
    }

    const current = readStorage(storageKeys.menuItems, INITIAL_MENU_ITEMS);
    writeStorage(
      storageKeys.menuItems,
      current.filter((entry) => entry.id !== itemId)
    );
  },

  async getSiteContent() {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('site_content')
        .select('*')
        .eq('id', 'main')
        .single();

      if (!error && data?.content) {
        return { ...defaultSiteContent, ...data.content };
      }
    }
    return readStorage(storageKeys.siteContent, defaultSiteContent);
  },

  async saveSiteContent(content) {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('site_content')
        .upsert({ id: 'main', content });
      if (error) throw error;
      return content;
    }

    writeStorage(storageKeys.siteContent, content);
    return content;
  },

  async uploadDishImage(file) {
    if (isSupabaseConfigured && supabase) {
      const fileExt = file.name.split('.').pop();
      const filePath = `dishes/${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('fung-hua-media')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('fung-hua-media').getPublicUrl(filePath);
      return data.publicUrl;
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('No se pudo procesar la imagen'));
      reader.readAsDataURL(file);
    });
  },
};