import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Image, ChevronUp, ChevronDown, AlertCircle } from 'lucide-react';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const emptyIngredient = () => ({ ingredient_name: '', quantity: '', unit: '' });
const emptyInstruction = () => ({ instruction: '' });

export default function RecipeForm({ initialData = null, categories = [], onSubmit, isLoading = false, submitLabel = 'Save Recipe' }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    recipe_name:      '',
    description:      '',
    image_url:        '',
    category_id:      '',
    preparation_time: '',
    cooking_time:     '',
    servings:         '',
    difficulty:       '',
    ingredients:      [emptyIngredient()],
    instructions:     [emptyInstruction()],
  });
  const [errors, setErrors]   = useState({});
  const [preview, setPreview] = useState('');

  // Load initial data for edit mode
  useEffect(() => {
    if (initialData) {
      setForm({
        recipe_name:      initialData.recipe_name      || '',
        description:      initialData.description      || '',
        image_url:        initialData.image_url         || '',
        category_id:      initialData.category_id      != null ? String(initialData.category_id) : '',
        preparation_time: initialData.preparation_time != null ? String(initialData.preparation_time) : '',
        cooking_time:     initialData.cooking_time      != null ? String(initialData.cooking_time) : '',
        servings:         initialData.servings          != null ? String(initialData.servings) : '',
        difficulty:       initialData.difficulty        || '',
        ingredients:      initialData.ingredients?.length
          ? initialData.ingredients.map((i) => ({
              ingredient_name: i.ingredient_name || '',
              quantity:        i.quantity != null ? String(i.quantity) : '',
              unit:            i.unit || '',
            }))
          : [emptyIngredient()],
        instructions:     initialData.instructions?.length
          ? initialData.instructions.map((i) => ({ instruction: i.instruction || '' }))
          : [emptyInstruction()],
      });
      setPreview(initialData.image_url || '');
    }
  }, [initialData]);

  // Live image preview
  useEffect(() => {
    setPreview(form.image_url);
  }, [form.image_url]);

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  // Ingredients
  const setIngredient = (index, field, value) => {
    setForm((prev) => {
      const updated = [...prev.ingredients];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, ingredients: updated };
    });
  };
  const addIngredient = () => setForm((p) => ({ ...p, ingredients: [...p.ingredients, emptyIngredient()] }));
  const removeIngredient = (i) => setForm((p) => ({ ...p, ingredients: p.ingredients.filter((_, idx) => idx !== i) }));

  // Instructions
  const setInstruction = (index, value) => {
    setForm((prev) => {
      const updated = [...prev.instructions];
      updated[index] = { instruction: value };
      return { ...prev, instructions: updated };
    });
  };
  const addInstruction = () => setForm((p) => ({ ...p, instructions: [...p.instructions, emptyInstruction()] }));
  const removeInstruction = (i) => setForm((p) => ({ ...p, instructions: p.instructions.filter((_, idx) => idx !== i) }));
  const moveInstruction = (i, dir) => {
    setForm((p) => {
      const arr = [...p.instructions];
      const j = i + dir;
      if (j < 0 || j >= arr.length) return p;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      return { ...p, instructions: arr };
    });
  };

  const validate = () => {
    const errs = {};
    if (!form.recipe_name.trim()) errs.recipe_name = 'Recipe name is required.';
    if (!form.category_id)        errs.category_id  = 'Please select a category.';
    form.ingredients.forEach((ing, i) => {
      if (!ing.ingredient_name.trim())
        errs[`ing_${i}`] = 'Ingredient name is required.';
    });
    form.instructions.forEach((ins, i) => {
      if (!ins.instruction.trim())
        errs[`ins_${i}`] = 'Instruction step cannot be empty.';
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...form,
      category_id:      form.category_id      ? parseInt(form.category_id, 10)      : null,
      preparation_time: form.preparation_time  ? parseInt(form.preparation_time, 10) : null,
      cooking_time:     form.cooking_time       ? parseInt(form.cooking_time, 10)      : null,
      servings:         form.servings           ? parseInt(form.servings, 10)           : null,
      difficulty:       form.difficulty         || null,
      ingredients:      form.ingredients.filter((i) => i.ingredient_name.trim()),
      instructions:     form.instructions.filter((i) => i.instruction.trim()),
    };
    await onSubmit(payload);
  };

  const FieldError = ({ name }) =>
    errors[name] ? (
      <p className="flex items-center gap-1 text-chili-400 text-xs mt-1">
        <AlertCircle size={12} /> {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* ── Basic Info ─────────────────────────────────────────── */}
      <section className="bg-soft-white border border-cream-300 rounded-md p-6 space-y-5 shadow-warm">
        <h2 className="font-display text-lg font-bold text-brown border-b border-cream-300 pb-3">
          Basic Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Recipe Name */}
          <div className="md:col-span-2">
            <label className="label">
              Recipe Name <span className="text-chili-400">*</span>
            </label>
            <input
              type="text"
              value={form.recipe_name}
              onChange={(e) => setField('recipe_name', e.target.value)}
              placeholder="e.g. Bicol Express"
              className={`input-field ${errors.recipe_name ? 'border-chili-400 ring-1 ring-chili-400/30' : ''}`}
            />
            <FieldError name="recipe_name" />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="label">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setField('description', e.target.value)}
              placeholder="Briefly describe this recipe…"
              rows={3}
              className="input-field resize-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="label">
              Category <span className="text-chili-400">*</span>
            </label>
            <select
              value={form.category_id}
              onChange={(e) => setField('category_id', e.target.value)}
              className={`input-field ${errors.category_id ? 'border-chili-400' : ''}`}
            >
              <option value="">Select a category…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <FieldError name="category_id" />
          </div>

          {/* Difficulty */}
          <div>
            <label className="label">Difficulty</label>
            <select
              value={form.difficulty}
              onChange={(e) => setField('difficulty', e.target.value)}
              className="input-field"
            >
              <option value="">Select difficulty…</option>
              {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {/* Prep time */}
          <div>
            <label className="label">Preparation Time (minutes)</label>
            <input
              type="number"
              min="0"
              value={form.preparation_time}
              onChange={(e) => setField('preparation_time', e.target.value)}
              placeholder="e.g. 20"
              className="input-field"
            />
          </div>

          {/* Cook time */}
          <div>
            <label className="label">Cooking Time (minutes)</label>
            <input
              type="number"
              min="0"
              value={form.cooking_time}
              onChange={(e) => setField('cooking_time', e.target.value)}
              placeholder="e.g. 45"
              className="input-field"
            />
          </div>

          {/* Servings */}
          <div>
            <label className="label">Servings</label>
            <input
              type="number"
              min="1"
              value={form.servings}
              onChange={(e) => setField('servings', e.target.value)}
              placeholder="e.g. 4"
              className="input-field"
            />
          </div>
        </div>
      </section>

      {/* ── Image ──────────────────────────────────────────────── */}
      <section className="bg-soft-white border border-cream-300 rounded-md p-6 space-y-4 shadow-warm">
        <h2 className="font-display text-lg font-bold text-brown border-b border-cream-300 pb-3">
          Recipe Image
        </h2>
        <div>
          <label className="label">Image URL</label>
          <input
            type="url"
            value={form.image_url}
            onChange={(e) => setField('image_url', e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="input-field"
          />
        </div>
        {/* Preview */}
        <div className="mt-3">
          {preview ? (
            <div className="relative rounded-md overflow-hidden h-52 border border-cream-300">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={() => setPreview('')}
              />
              <span className="absolute bottom-2 right-2 text-xs bg-brown/80 text-cream px-2 py-0.5 rounded">
                Preview
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-40 rounded-md bg-cream border border-dashed border-cream-300 text-brown-500 gap-2">
              <Image size={24} className="opacity-40" />
              <span className="text-sm">Enter a URL above to preview the image</span>
            </div>
          )}
        </div>
      </section>

      {/* ── Ingredients ────────────────────────────────────────── */}
      <section className="bg-soft-white border border-cream-300 rounded-md p-6 space-y-4 shadow-warm">
        <h2 className="font-display text-lg font-bold text-brown border-b border-cream-300 pb-3">
          Ingredients
        </h2>

        <div className="space-y-3">
          {/* Header row */}
          <div className="hidden sm:grid grid-cols-12 gap-2 text-xs font-semibold text-brown-500 uppercase tracking-wide px-1">
            <span className="col-span-5">Ingredient</span>
            <span className="col-span-3">Quantity</span>
            <span className="col-span-3">Unit</span>
            <span className="col-span-1" />
          </div>

          {form.ingredients.map((ing, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-start">
              <div className="col-span-12 sm:col-span-5">
                <input
                  type="text"
                  value={ing.ingredient_name}
                  onChange={(e) => setIngredient(i, 'ingredient_name', e.target.value)}
                  placeholder="Ingredient name"
                  className={`input-field ${errors[`ing_${i}`] ? 'border-chili-400' : ''}`}
                />
                <FieldError name={`ing_${i}`} />
              </div>
              <div className="col-span-5 sm:col-span-3">
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={ing.quantity}
                  onChange={(e) => setIngredient(i, 'quantity', e.target.value)}
                  placeholder="Qty"
                  className="input-field"
                />
              </div>
              <div className="col-span-5 sm:col-span-3">
                <input
                  type="text"
                  value={ing.unit}
                  onChange={(e) => setIngredient(i, 'unit', e.target.value)}
                  placeholder="Unit"
                  className="input-field"
                />
              </div>
              <div className="col-span-2 sm:col-span-1 flex items-center justify-center pt-1">
                <button
                  type="button"
                  onClick={() => removeIngredient(i)}
                  disabled={form.ingredients.length === 1}
                  className="p-2 rounded text-brown-500 hover:text-chili-400 hover:bg-cream disabled:opacity-30 transition-colors"
                  aria-label="Remove ingredient"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={addIngredient} className="btn-ghost text-sm mt-2">
          <Plus size={15} />
          Add Ingredient
        </button>
      </section>

      {/* ── Instructions ───────────────────────────────────────── */}
      <section className="bg-soft-white border border-cream-300 rounded-md p-6 space-y-4 shadow-warm">
        <h2 className="font-display text-lg font-bold text-brown border-b border-cream-300 pb-3">
          Cooking Instructions
        </h2>

        <div className="space-y-3">
          {form.instructions.map((ins, i) => (
            <div key={i} className="flex gap-3 items-start">
              {/* Step number */}
              <span className="flex-shrink-0 w-7 h-7 rounded bg-chili text-soft-white text-xs font-bold flex items-center justify-center mt-1">
                {i + 1}
              </span>

              <div className="flex-1">
                <textarea
                  value={ins.instruction}
                  onChange={(e) => setInstruction(i, e.target.value)}
                  placeholder={`Step ${i + 1}: Describe what to do…`}
                  rows={2}
                  className={`input-field resize-none ${errors[`ins_${i}`] ? 'border-chili-400' : ''}`}
                />
                <FieldError name={`ins_${i}`} />
              </div>

              {/* Controls */}
              <div className="flex-shrink-0 flex flex-col gap-1 mt-1">
                <button type="button" onClick={() => moveInstruction(i, -1)} disabled={i === 0}
                  className="p-1 rounded text-brown-500 hover:bg-cream hover:text-brown disabled:opacity-30"
                  aria-label="Move up">
                  <ChevronUp size={14} />
                </button>
                <button type="button" onClick={() => moveInstruction(i, 1)} disabled={i === form.instructions.length - 1}
                  className="p-1 rounded text-brown-500 hover:bg-cream hover:text-brown disabled:opacity-30"
                  aria-label="Move down">
                  <ChevronDown size={14} />
                </button>
                <button type="button" onClick={() => removeInstruction(i)} disabled={form.instructions.length === 1}
                  className="p-1 rounded text-brown-500 hover:text-chili-400 hover:bg-cream disabled:opacity-30"
                  aria-label="Remove step">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={addInstruction} className="btn-ghost text-sm mt-2">
          <Plus size={15} />
          Add Step
        </button>
      </section>

      {/* ── Actions ────────────────────────────────────────────── */}
      <div className="flex flex-col-reverse sm:flex-row gap-3 justify-end pb-4">
        <button type="button" onClick={() => navigate(-1)} className="btn-ghost">
          Cancel
        </button>
        <button type="submit" disabled={isLoading} className="btn-primary min-w-[150px] justify-center">
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-soft-white border-t-transparent rounded-full animate-spin" />
              Saving…
            </>
          ) : submitLabel}
        </button>
      </div>
    </form>
  );
}
