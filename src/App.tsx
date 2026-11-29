import { useState } from "react";
import "./App.css";
import CategorySection from "./components/CategorySection";
import RandomQuestion from "./components/RandomQuestion";
import InstructionsButton from "./components/InstructionsButton";
import CategorySettingsButton from "./components/CategorySettingsButton";
import questionsData from "./data/questions.json";
import {
  BARTO_SELECTION_CATEGORY,
  isExcludedFromRandom,
  clearBartoUnlocked,
  persistBartoUnlocked,
  readBartoUnlockedFromStorage,
} from "./constants/categories";
import {
  isCategoryEnabled,
  persistDisabledCategories,
  readDisabledCategories,
} from "./constants/categoryVisibility";
import { FAVICON_SRC } from "./constants/assets";
import ParallaxBackground from "./components/ParallaxBackground";

interface QuestionCategory {
  category: string;
  questions: string[];
}

interface Question {
  category: string;
  question: string;
}

const categories: QuestionCategory[] = questionsData;

function App() {
  const [bartoUnlocked, setBartoUnlocked] = useState(readBartoUnlockedFromStorage);
  const [bartoSectionVisible, setBartoSectionVisible] = useState(
    readBartoUnlockedFromStorage
  );

  const regularCategories = categories.filter(
    (group) => group.category !== BARTO_SELECTION_CATEGORY
  );
  const categoryNames = regularCategories.map((group) => group.category);

  const [disabledCategories, setDisabledCategories] = useState(
    () => readDisabledCategories(categoryNames)
  );

  const isCategoryActive = (category: string) =>
    isCategoryEnabled(category, disabledCategories);

  const cardsForRandom: Question[] = categories
    .filter((group) => !isExcludedFromRandom(group.category))
    .filter((group) => isCategoryActive(group.category))
    .flatMap(({ category, questions }) =>
      questions.map((question) => ({ category, question }))
    );

  const bartoGroup = categories.find(
    (group) => group.category === BARTO_SELECTION_CATEGORY
  );
  const bartoQuestions = bartoGroup?.questions ?? [];

  const visibleRegularCategories = regularCategories.filter((group) =>
    isCategoryActive(group.category)
  );

  const handleToggleCategory = (category: string, enabled: boolean) => {
    setDisabledCategories((previous) => {
      const next = new Set(previous);
      if (enabled) {
        next.delete(category);
      } else {
        next.add(category);
      }
      persistDisabledCategories(next);
      return next;
    });
  };

  const handleEnableAllCategories = () => {
    const next = new Set<string>();
    persistDisabledCategories(next);
    setDisabledCategories(next);
  };

  const handleBartoUnlock = () => {
    persistBartoUnlocked();
    setBartoUnlocked(true);
    setBartoSectionVisible(true);
  };

  const handleBartoClose = () => {
    clearBartoUnlocked();
    setBartoUnlocked(false);
    setBartoSectionVisible(false);
  };

  return (
    <>
      <ParallaxBackground />
      <div className="app-container">
        <header className="main-title-hero" aria-label="Mega Ice-breaker">
          <div className="main-title-float">
            <img
              className="main-title-icon"
              src={FAVICON_SRC}
              width={64}
              height={64}
              alt=""
              aria-hidden="true"
              draggable={false}
            />
            <h1 className="main-title">
              <span className="main-title-eyebrow">Mega</span>
              <span className="main-title-word">
                Ice<span className="main-title-hyphen">-</span>breaker
              </span>
            </h1>
          </div>
        </header>

        <RandomQuestion cards={cardsForRandom} />

        {bartoUnlocked && bartoSectionVisible && bartoQuestions.length > 0 && (
          <div className="barto-selection-container">
            <div className="barto-selection-header">
              <div className="divider divider--special">
                <h2>Barto&apos;s Selection</h2>
              </div>
              <button
                type="button"
                className="barto-close-button"
                onClick={handleBartoClose}
                aria-label="Cerrar Barto's Selection"
                title="Cerrar"
              >
                &times;
              </button>
            </div>
            <p className="barto-selection-intro">
              Preguntas curadas a mano — no salen en el sorteo aleatorio.
            </p>
            <CategorySection
              category={BARTO_SELECTION_CATEGORY}
              questions={bartoQuestions}
              isSpecial
            />
          </div>
        )}

        <div className="divider">
          <h2 id="categories-heading">Todas las categorías</h2>
        </div>

        <section className="categories-container" aria-labelledby="categories-heading">
          {visibleRegularCategories.length > 0 ? (
            visibleRegularCategories.map(({ category, questions }) => (
              <CategorySection
                key={category}
                category={category}
                questions={questions}
              />
            ))
          ) : (
            <p className="categories-empty-hint">
              No hay categorías visibles. Abre la configuración y activa al menos una.
            </p>
          )}
        </section>

        <footer className="app-footer">
          <p>
            Proyecto hecho por{" "}
            <a
              href="https://www.instagram.com/mega_barto/"
              target="_blank"
              rel="noopener noreferrer"
            >
              alguien con habilidades sociales cuestionables
            </a>
          </p>
        </footer>
      </div>

      <div className="floating-actions">
        <CategorySettingsButton
          categories={categoryNames}
          disabledCategories={disabledCategories}
          onToggleCategory={handleToggleCategory}
          onEnableAll={handleEnableAllCategories}
        />

        <InstructionsButton
          bartoSectionVisible={bartoSectionVisible}
          onBartoUnlock={handleBartoUnlock}
        />
      </div>
    </>
  );
}

export default App;
