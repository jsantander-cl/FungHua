import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ImagePlus,
  KeyRound,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const EMPTY_FORM = {
  id: '',
  categoryId: 'ofertas',
  name: '',
  description: '',
  price: '',
  tag: '',
  featured: false,
  available: true,
  imageUrl: '',
};

export function AdminPanelModal({
  isOpen,
  onClose,
  categories,
  items,
  siteContent,
  onSaveItem,
  onDeleteItem,
  onSaveSiteContent,
  onUploadImage,
}) {
  const expectedCode = RESTAURANT_CONFIG.adminAccess.passcode;
  const sessionKey = RESTAURANT_CONFIG.storageKeys.adminSession;

  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(sessionKey) === 'true';
    } catch {
      return false;
    }
  });
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('menu');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  const [formState, setFormState] = useState(EMPTY_FORM);
  const [contentForm, setContentForm] = useState(siteContent);
  const [statusMessage, setStatusMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    setContentForm(siteContent);
  }, [siteContent]);

  useEffect(() => {
    if (!formState.categoryId && categories.length > 0) {
      setFormState((prev) => ({ ...prev, categoryId: categories[0].id }));
    }
  }, [categories, formState.categoryId]);

  const filteredAdminItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedCategoryFilter === 'all' || item.categoryId === selectedCategoryFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, searchTerm, selectedCategoryFilter]);

  if (!isOpen) return null;

  function notify(msg) {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? '' : prev));
    }, 3000);
  }

  function handleUnlock(e) {
    e.preventDefault();
    if (passcodeInput.trim() === expectedCode) {
      setUnlocked(true);
      setAuthError('');
      setPasscodeInput('');
      try {
        sessionStorage.setItem(sessionKey, 'true');
      } catch {
        // Ignorar restricciones de almacenamiento en navegación privada
      }
    } else {
      setAuthError('Clave de acceso incorrecta.');
    }
  }

  function handleSelectForEdit(item) {
    setFormState({
      id: item.id,
      categoryId: item.categoryId,
      name: item.name,
      description: item.description || '',
      price: String(item.price ?? ''),
      tag: item.tag || '',
      featured: Boolean(item.featured),
      available: Boolean(item.available),
      imageUrl: item.imageUrl || '',
    });
  }

  function handleResetForm() {
    setFormState({
      ...EMPTY_FORM,
      categoryId: categories[0]?.id || 'ofertas',
    });
  }

  async function handlePhotoFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const url = await onUploadImage(file);
      setFormState((prev) => ({ ...prev, imageUrl: url }));
      notify('Imagen cargada correctamente.');
    } catch {
      notify('No se pudo subir la imagen.');
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleDishSubmit(e) {
    e.preventDefault();
    if (!formState.name.trim()) return;
    setSaving(true);
    try {
      const slugBase = formState.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const payload = {
        id: formState.id || `${slugBase || 'plato'}-${Date.now()}`,
        categoryId: formState.categoryId,
        name: formState.name.trim(),
        description: formState.description.trim(),
        price: Math.max(0, Number(formState.price) || 0),
        tag: formState.tag.trim(),
        featured: Boolean(formState.featured),
        available: Boolean(formState.available),
        imageUrl: formState.imageUrl.trim(),
      };
      await onSaveItem(payload);
      handleResetForm();
      notify('Plato guardado en la carta.');
    } finally {
      setSaving(false);
    }
  }

  async function handleContentSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSiteContent(contentForm);
      notify('Textos y promoción actualizados.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/60 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Panel de administración Fung Hua"
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-xl border border-stone-200 bg-[#FAF7F2] shadow-lg sm:rounded-lg">
        <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3.5 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B1E1E]">
              Autogestión del Restaurante
            </p>
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              Panel de Administración
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-stone-200 text-stone-700 hover:bg-stone-100"
            aria-label="Cerrar panel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handleUnlock} className="mx-auto w-full max-w-sm space-y-4 p-6 sm:my-8">
            <div className="flex items-center gap-2 text-stone-800">
              <KeyRound className="h-5 w-5 text-[#8B1E1E]" />
              <h3 className="font-semibold text-base">Acceso del equipo</h3>
            </div>
            <p className="text-xs leading-relaxed text-stone-600">
              Ingresa la clave de administración para editar precios, fotos de la carta y textos de la web.
            </p>
            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-stone-700">
                Clave de acceso
              </label>
              <input
                id="admin-pass"
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#8B1E1E] focus:outline-none"
                placeholder="••••••••"
                required
              />
              {authError && <p className="mt-1.5 text-xs font-medium text-[#8B1E1E]">{authError}</p>}
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#8B1E1E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#681414]"
            >
              Ingresar al panel
            </button>
          </form>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('menu')}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold sm:text-sm ${
                    activeTab === 'menu'
                      ? 'bg-[#8B1E1E] text-white'
                      : 'border border-stone-200 bg-white text-stone-700'
                  }`}
                >
                  Carta, Precios y Fotos
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('content')}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold sm:text-sm ${
                    activeTab === 'content'
                      ? 'bg-[#8B1E1E] text-white'
                      : 'border border-stone-200 bg-white text-stone-700'
                  }`}
                >
                  Textos y Promoción
                </button>
              </div>

              {statusMessage && (
                <div className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                  <Check className="h-3.5 w-3.5" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </div>

            {activeTab === 'menu' ? (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={handleDishSubmit}
                  className="space-y-3.5 rounded-lg border border-stone-200 bg-white p-4 lg:col-span-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-stone-900">
                      {formState.id ? 'Editar plato existente' : 'Agregar nuevo plato'}
                    </h3>
                    {formState.id && (
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="text-xs font-semibold text-[#8B1E1E] hover:underline"
                      >
                        + Nuevo
                      </button>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700">Categoría</label>
                    <select
                      value={formState.categoryId}
                      onChange={(e) => setFormState({ ...formState, categoryId: e.target.value })}
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700">Nombre del plato</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Ej: Arroz Chaufán Especial"
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-stone-700">Valor (CLP)</label>
                      <input
                        type="number"
                        min="0"
                        step="100"
                        required
                        value={formState.price}
                        onChange={(e) => setFormState({ ...formState, price: e.target.value })}
                        placeholder="14900"
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700">Etiqueta</label>
                      <input
                        type="text"
                        value={formState.tag}
                        onChange={(e) => setFormState({ ...formState, tag: e.target.value })}
                        placeholder="Ej: Recomendado"
                        className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700">Descripción</label>
                    <textarea
                      rows={2}
                      value={formState.description}
                      onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                      placeholder="Ingredientes, porción o preparación..."
                      className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700">Foto del plato</label>
                    <div className="mt-1 flex items-center gap-3">
                      {formState.imageUrl && (
                        <img
                          src={formState.imageUrl}
                          alt="Vista previa"
                          className="h-12 w-16 shrink-0 rounded object-cover border border-stone-200"
                        />
                      )}
                      <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-stone-300 bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-stone-700 hover:border-[#8B1E1E]">
                        <ImagePlus className="h-4 w-4 text-[#8B1E1E]" />
                        <span>{uploadingPhoto ? 'Subiendo...' : 'Subir foto'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoFileChange}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  <label className="flex items-center gap-2 pt-1 text-xs font-medium text-stone-700">
                    <input
                      type="checkbox"
                      checked={formState.available}
                      onChange={(e) => setFormState({ ...formState, available: e.target.checked })}
                      className="h-4 w-4 rounded border-stone-300 text-[#8B1E1E]"
                    />
                    <span>Disponible en la carta pública</span>
                  </label>

                  <button
                    type="submit"
                    disabled={saving || uploadingPhoto}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#8B1E1E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#681414] disabled:opacity-60"
                  >
                    {formState.id ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    <span>{saving ? 'Guardando...' : formState.id ? 'Guardar cambios' : 'Agregar plato'}</span>
                  </button>
                </form>

                <div className="space-y-3 lg:col-span-7">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
                      <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Filtrar plato..."
                        className="w-full rounded-md border border-stone-300 bg-white py-2 pr-3 pl-9 text-sm text-stone-900"
                      />
                    </div>
                    <select
                      value={selectedCategoryFilter}
                      onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                      className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                    >
                      <option value="all">Todas las categorías</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
                    {filteredAdminItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-md border border-stone-200 bg-white px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-stone-900">
                            {item.name}
                          </p>
                          <p className="tabular-price text-xs font-medium text-[#8B1E1E]">
                            ${Number(item.price || 0).toLocaleString('es-CL')} CLP ·{' '}
                            <span className="text-stone-500">
                              {item.available ? 'Visible' : 'Oculto'}
                            </span>
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleSelectForEdit(item)}
                            className="rounded border border-stone-300 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:border-[#8B1E1E] hover:text-[#8B1E1E]"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteItem(item.id);
                              notify('Plato eliminado.');
                            }}
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-stone-200 text-stone-500 hover:border-red-300 hover:text-red-700"
                            aria-label={`Eliminar ${item.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleContentSubmit}
                className="space-y-4 rounded-lg border border-stone-200 bg-white p-4 sm:p-6"
              >
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Título principal (Hero)</label>
                  <input
                    type="text"
                    value={contentForm.heroTitle}
                    onChange={(e) => setContentForm({ ...contentForm, heroTitle: e.target.value })}
                    className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">Bajada / Descripción inicial</label>
                  <textarea
                    rows={2}
                    value={contentForm.heroSubtitle}
                    onChange={(e) => setContentForm({ ...contentForm, heroSubtitle: e.target.value })}
                    className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">Sección Nosotros</label>
                  <textarea
                    rows={3}
                    value={contentForm.aboutDescription}
                    onChange={(e) =>
                      setContentForm({ ...contentForm, aboutDescription: e.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                  />
                </div>

                <div className="rounded-md border border-stone-200 bg-[#FAF7F2] p-4 space-y-3">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                    <input
                      type="checkbox"
                      checked={Boolean(contentForm.promoBannerActive)}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, promoBannerActive: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-stone-300"
                    />
                    <span>Mostrar aviso o promoción destacada</span>
                  </label>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={contentForm.promoBannerBadge}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, promoBannerBadge: e.target.value })
                      }
                      placeholder="Etiqueta (ej: Especial Black Friday)"
                      className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                    />
                    <input
                      type="text"
                      value={contentForm.promoBannerTitle}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, promoBannerTitle: e.target.value })
                      }
                      placeholder="Título de la promoción"
                      className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={contentForm.promoBannerText}
                    onChange={(e) =>
                      setContentForm({ ...contentForm, promoBannerText: e.target.value })
                    }
                    placeholder="Detalle del aviso o promoción"
                    className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-md bg-[#8B1E1E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#681414]"
                >
                  <Save className="h-4 w-4" />
                  <span>{saving ? 'Guardando...' : 'Guardar textos'}</span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}