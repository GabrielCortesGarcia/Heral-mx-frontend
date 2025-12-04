import { useState } from "react";
import { Pencil, FolderTree, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { ConfirmDialog } from "../components/ConfirmDialog";

interface Category {
  id: string;
  name: string;
}

const initialCategories: Category[] = [
  { id: "demolicion", name: "Demolición" },
  { id: "concreto", name: "Conreto" },
  { id: "compactado", name: "Compactado" },
  { id: "generador", name: "Generador" },
  { id: "forja", name: "Forja" },
  { id: "carpinteria", name: "Carpinteria" },
];

export function Categories() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    categoryId: string | null;
  }>({ isOpen: false, categoryId: null });

  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setEditValue(category.name);
  };

  const saveEdit = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, name: editValue } : cat))
    );
    setEditingId(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const startAddCategory = () => {
    setIsAdding(true);
    setNewCategoryName("");
  };

  const saveNewCategory = () => {
    if (newCategoryName.trim()) {
      const newId = newCategoryName.toLowerCase().replace(/\s+/g, "-");
      const newCategory: Category = {
        id: newId,
        name: newCategoryName.trim(),
      };
      setCategories((prev) => [...prev, newCategory]);
      setIsAdding(false);
      setNewCategoryName("");
      toast.success("Categoría agregada exitosamente");
    }
  };

  const cancelAddCategory = () => {
    setIsAdding(false);
    setNewCategoryName("");
  };

  const deleteCategory = (id: string) => {
    setDeleteConfirm({ isOpen: true, categoryId: id });
  };

  const confirmDeleteCategory = () => {
    if (deleteConfirm.categoryId) {
      setCategories((prev) => prev.filter((cat) => cat.id !== deleteConfirm.categoryId));
      toast.success("Categoría eliminada exitosamente");
    }
    setDeleteConfirm({ isOpen: false, categoryId: null });
  };

  const cancelDeleteCategory = () => {
    setDeleteConfirm({ isOpen: false, categoryId: null });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="mb-1">Categorías</h1>
          <p className="text-muted-foreground">
            Administra las categorías de productos
          </p>
        </div>
        <button
          onClick={startAddCategory}
          className="bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] px-6 py-3 border-2 border-[#1a1a1a] transition-colors inline-flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Nueva Categoría
        </button>
      </div>

      <div className="bg-white border-2 border-border p-6">
        <div className="space-y-4">
          {isAdding && (
            <div className="flex items-center gap-4 p-4 border-2 border-dashed border-[#f9ba4a] bg-[#ffdba4]/20">
              <div className="bg-[#ffdba4] p-3 border-2 border-[#f9ba4a]">
                <FolderTree className="w-6 h-6 text-[#1a1a1a]" />
              </div>
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Nombre de la nueva categoría"
                className="flex-1 px-4 py-2 border-2 border-[#f9ba4a] rounded-sm outline-none"
                autoFocus
                onKeyPress={(e) => {
                  if (e.key === "Enter") saveNewCategory();
                }}
              />
              <button
                onClick={saveNewCategory}
                className="bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] px-6 py-2 transition-colors"
              >
                Agregar
              </button>
              <button
                onClick={cancelAddCategory}
                className="px-6 py-2 border-2 border-border hover:bg-muted transition-colors"
              >
                Cancelar
              </button>
            </div>
          )}

          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center gap-4 p-4 border-2 border-border"
            >
              <div className="bg-[#ffdba4] p-3 border-2 border-[#f9ba4a]">
                <FolderTree className="w-6 h-6 text-[#1a1a1a]" />
              </div>

              {editingId === category.id ? (
                <>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="flex-1 px-4 py-2 border-2 border-[#f9ba4a] rounded-sm outline-none"
                    autoFocus
                  />
                  <button
                    onClick={() => saveEdit(category.id)}
                    className="bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] px-6 py-2 transition-colors"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-6 py-2 border-2 border-border hover:bg-muted transition-colors"
                  >
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <div className="flex-1">
                    <h3>{category.name}</h3>
                    <p className="text-sm text-muted-foreground">ID: {category.id}</p>
                  </div>
                  <button
                    onClick={() => startEdit(category)}
                    className="p-2 hover:bg-muted transition-colors"
                    title="Editar nombre"
                  >
                    <Pencil className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => deleteCategory(category.id)}
                    className="p-2 hover:bg-red-50 transition-colors text-destructive"
                    title="Eliminar categoría"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 bg-[#ffdba4] border-2 border-[#f9ba4a] p-4">
          <p className="text-sm text-[#1a1a1a]">
            <strong>Nota:</strong> Puedes agregar, editar y eliminar categorías según tus necesidades.
          </p>
        </div>
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Confirmar eliminación"
        message="¿Estás seguro de eliminar esta categoría?"
        onConfirm={confirmDeleteCategory}
        onCancel={cancelDeleteCategory}
      />
    </div>
  );
}