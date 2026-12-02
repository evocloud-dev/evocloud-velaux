import { getLanguage } from '../utils/common';
const localeData = {
  en: {
    Timeline: {
      expand: 'Expand',
      fold: 'Fold',
    },
    Balloon: {
      close: 'Close',
    },
    Card: {
      expand: 'Expand',
      fold: 'Fold',
    },
    Dialog: {
      close: 'Close',
      ok: 'OK',
      cancel: 'Cancel',
    },
    Drawer: {
      close: 'Close',
    },
    Message: {
      closeAriaLabel: 'Close',
    },
    Pagination: {
      prev: 'Prev',
      next: 'Next',
      goTo: 'Go To',
      page: 'Page',
      go: 'Go',
      total: 'Page {current} of {total} pages.',
      labelPrev: 'Prev page, current page {current}',
      labelNext: 'Next page, current page {current}',
      inputAriaLabel: 'Please enter the page to jump to',
      selectAriaLabel: 'Please select page size',
      pageSize: 'Page Size:',
    },
    Input: {
      clear: 'Clear',
    },
    List: {
      empty: 'No Data',
    },
    Select: {
      selectPlaceholder: 'Please select',
      autoCompletePlaceholder: 'Please enter',
      notFoundContent: 'No Options',
      maxTagPlaceholder: '{selected}/{total} items have been selected.',
      selectAll: 'Select All',
    },
    Table: {
      empty: 'No Data',
      ok: 'OK',
      reset: 'Reset',
      asc: 'Asc',
      desc: 'Desc',
      expanded: 'Expanded',
      folded: 'Folded',
      filter: 'Filter',
      selectAll: 'Select All',
    },
    Upload: {
      card: {
        cancel: 'Cancel',
        delete: 'Delete',
      },
      upload: {
        delete: 'Delete',
      },
    },
    Search: {
      buttonText: 'Search',
    },
    Tag: {
      delete: 'Delete',
    },
    Switch: {
      on: 'On',
      off: 'Off',
    },
    Tab: {
      closeAriaLabel: 'Close',
    },
  },
  fr: {
    Timeline: {
      expand: 'Développer',
      fold: 'Réduire',
    },
    Balloon: {
      close: 'Fermer',
    },
    Card: {
      expand: 'Développer',
      fold: 'Réduire',
    },
    Dialog: {
      close: 'Fermer',
      ok: 'OK',
      cancel: 'Annuler',
    },
    Drawer: {
      close: 'Fermer',
    },
    Message: {
      closeAriaLabel: 'Fermer',
    },
    Pagination: {
      prev: 'Précédent',
      next: 'Suivant',
      goTo: 'Aller à',
      page: 'Page',
      go: 'OK',
      total: 'Page {current} sur {total}.',
      labelPrev: 'Page précédente, page actuelle {current}',
      labelNext: 'Page suivante, page actuelle {current}',
      inputAriaLabel: 'Saisissez la page à atteindre',
      selectAriaLabel: 'Choisissez le nombre par page',
      pageSize: 'Par page :',
    },
    Input: {
      clear: 'Effacer',
    },
    List: {
      empty: 'Aucune donnée',
    },
    Select: {
      selectPlaceholder: 'Sélectionnez',
      autoCompletePlaceholder: 'Saisissez',
      notFoundContent: 'Aucune option',
      maxTagPlaceholder: '{selected}/{total} éléments sélectionnés.',
      selectAll: 'Tout sélectionner',
    },
    Table: {
      empty: 'Aucune donnée',
      ok: 'OK',
      reset: 'Réinitialiser',
      asc: 'Croissant',
      desc: 'Décroissant',
      expanded: 'Développé',
      folded: 'Réduit',
      filter: 'Filtrer',
      selectAll: 'Tout sélectionner',
    },
    Upload: {
      card: {
        cancel: 'Annuler',
        delete: 'Supprimer',
      },
      upload: {
        delete: 'Supprimer',
      },
    },
    Search: {
      buttonText: 'Rechercher',
    },
    Tag: {
      delete: 'Supprimer',
    },
    Switch: {
      on: 'Activé',
      off: 'Désactivé',
    },
    Tab: {
      closeAriaLabel: 'Fermer',
    },
  },
};

class SingletonLocal {
  private constructor() {}
  private static instance: SingletonLocal | null = null;
  static getInstance(): SingletonLocal {
    this.instance = this.instance || new SingletonLocal();
    return this.instance;
  }
  private local: any;
  setLocal(value: any) {
    this.local = value;
  }
  getLocal() {
    return () => {
      const language = getLanguage();
      return this.local[language] ?? this.local.en;
    };
  }
}
SingletonLocal.getInstance().setLocal(localeData);
export const locale = SingletonLocal.getInstance().getLocal();
