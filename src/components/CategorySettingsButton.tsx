import { useId, useState } from 'react';
import '../App.css';
import Modal from './Modal';

interface CategorySettingsButtonProps {
  categories: string[];
  disabledCategories: Set<string>;
  onToggleCategory: (category: string, enabled: boolean) => void;
  onEnableAll: () => void;
}

const SettingsGearIcon = () => (
  <svg
    className="settings-button-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.75.75 0 0 0 .18-.96l-1.92-3.32a.75.75 0 0 0-.91-.33l-2.39.96a7.02 7.02 0 0 0-1.63-.94l-.36-2.54A.75.75 0 0 0 14.04 1h-4.08a.75.75 0 0 0-.74.64l-.36 2.54c-.59.24-1.14.55-1.63.94l-2.39-.96a.75.75 0 0 0-.91.33L1.99 7.47a.75.75 0 0 0 .18.96l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.75.75 0 0 0-.18.96l1.92 3.32c.18.31.57.44.91.33l2.39-.96c.49.39 1.04.7 1.63.94l.36 2.54c.08.56.51.99 1.07 1.07h4.08c.56-.08.99-.51 1.07-1.07l.36-2.54c.59-.24 1.14-.55 1.63-.94l2.39.96c.34.11.73-.02.91-.33l1.92-3.32a.75.75 0 0 0-.18-.96l-2.03-1.58zM12 15.25A3.25 3.25 0 1 1 12 8.75a3.25 3.25 0 0 1 0 6.5z" />
  </svg>
);

const CategorySettingsButton = ({
  categories,
  disabledCategories,
  onToggleCategory,
  onEnableAll,
}: CategorySettingsButtonProps) => {
  const [open, setOpen] = useState(false);
  const baseId = useId();

  const enabledCount = categories.filter(
    (category) => !disabledCategories.has(category)
  ).length;

  return (
    <>
      <button
        type="button"
        className="settings-button"
        onClick={() => setOpen(true)}
        aria-label="Configurar categorías visibles"
        title="Categorías"
      >
        <SettingsGearIcon />
      </button>

      <Modal open={open} onClose={() => setOpen(false)} ariaLabelledBy="settings-modal-title">
        <div className="instructions-modal settings-modal" role="document">
          <button
            type="button"
            className="close-button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar configuración"
            title="Cerrar (ESC)"
          >
            &times;
          </button>

          <div className="modal-header">
            <div className="modal-icon modal-icon--settings" aria-hidden="true">
              <SettingsGearIcon />
            </div>
            <h2 id="settings-modal-title">Categorías</h2>
          </div>

          <div className="instructions-content settings-modal-content">
            <p className="settings-modal-intro">
              Activa o desactiva qué categorías aparecen en la lista y en la pregunta
              aleatoria. Tus preferencias se guardan en este navegador.
            </p>

            <div
              className="category-settings-panel"
              role="group"
              aria-labelledby="settings-categories-heading"
            >
              <h3 id="settings-categories-heading" className="category-settings-heading">
                Lista de categorías
              </h3>
              <ul className="category-settings-list">
                {categories.map((category, index) => {
                  const inputId = `${baseId}-category-${index}`.replace(/:/g, '');
                  const enabled = !disabledCategories.has(category);

                  return (
                    <li key={category}>
                      <label className="category-switch-row">
                        <span className="category-switch-label">{category}</span>
                        <input
                          type="checkbox"
                          role="switch"
                          className="category-switch-input"
                          id={inputId}
                          checked={enabled}
                          onChange={(event) =>
                            onToggleCategory(category, event.target.checked)
                          }
                        />
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="settings-modal-footer">
              <p className="settings-modal-count" aria-live="polite">
                {enabledCount} de {categories.length} activas
              </p>
              <button
                type="button"
                className="settings-enable-all"
                onClick={onEnableAll}
                disabled={enabledCount === categories.length}
              >
                Activar todas
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default CategorySettingsButton;