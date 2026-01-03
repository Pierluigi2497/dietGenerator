/**
 * Salva dati nel localStorage
 * @param {string} key - Chiave
 * @param {any} data - Dati da salvare
 */
export const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Errore salvataggio ${key}:`, error);
  }
};

/**
 * Carica dati dal localStorage
 * @param {string} key - Chiave
 * @param {any} defaultValue - Valore default se non trovato
 * @returns {any} Dati caricati
 */
export const loadFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Errore caricamento ${key}:`, error);
    return defaultValue;
  }
};

/**
 * Rimuove dati dal localStorage
 * @param {string} key - Chiave
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Errore rimozione ${key}:`, error);
  }
};
