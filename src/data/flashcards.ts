export interface Flashcard {
  category: string;
  spanish: string;
  english: string;
  quiz: {
    type: 'multiple-choice';
    options: string[];
  };
}

export const flashcards: Flashcard[] = [
  // Animals
  {
    category: 'animals',
    spanish: 'el gato',
    english: 'the cat',
    quiz: {
      type: 'multiple-choice',
      options: ['the dog', 'the house', 'the cat', 'the bird']
    }
  },
  {
    category: 'animals',
    spanish: 'el perro',
    english: 'the dog',
    quiz: {
      type: 'multiple-choice',
      options: ['the cat', 'the dog', 'the fish', 'the bird']
    }
  },
  {
    category: 'animals',
    spanish: 'el pájaro',
    english: 'the bird',
    quiz: {
      type: 'multiple-choice',
      options: ['the cat', 'the fish', 'the bird', 'the dog']
    }
  },
  {
    category: 'animals',
    spanish: 'el pez',
    english: 'the fish',
    quiz: {
      type: 'multiple-choice',
      options: ['the bird', 'the fish', 'the cat', 'the dog']
    }
  },
  {
    category: 'animals',
    spanish: 'el caballo',
    english: 'the horse',
    quiz: {
      type: 'multiple-choice',
      options: ['the cow', 'the horse', 'the sheep', 'the goat']
    }
  },

  // Food
  {
    category: 'food',
    spanish: 'la manzana',
    english: 'the apple',
    quiz: {
      type: 'multiple-choice',
      options: ['the orange', 'the apple', 'the banana', 'the grape']
    }
  },
  {
    category: 'food',
    spanish: 'el pan',
    english: 'the bread',
    quiz: {
      type: 'multiple-choice',
      options: ['the rice', 'the bread', 'the pasta', 'the potato']
    }
  },
  {
    category: 'food',
    spanish: 'la leche',
    english: 'the milk',
    quiz: {
      type: 'multiple-choice',
      options: ['the water', 'the juice', 'the milk', 'the coffee']
    }
  },
  {
    category: 'food',
    spanish: 'el arroz',
    english: 'the rice',
    quiz: {
      type: 'multiple-choice',
      options: ['the bread', 'the pasta', 'the rice', 'the potato']
    }
  },
  {
    category: 'food',
    spanish: 'la carne',
    english: 'the meat',
    quiz: {
      type: 'multiple-choice',
      options: ['the fish', 'the chicken', 'the meat', 'the pork']
    }
  },

  // Verbs
  {
    category: 'verbs',
    spanish: 'comer',
    english: 'to eat',
    quiz: {
      type: 'multiple-choice',
      options: ['to drink', 'to sleep', 'to eat', 'to walk']
    }
  },
  {
    category: 'verbs',
    spanish: 'beber',
    english: 'to drink',
    quiz: {
      type: 'multiple-choice',
      options: ['to eat', 'to drink', 'to sleep', 'to run']
    }
  },
  {
    category: 'verbs',
    spanish: 'dormir',
    english: 'to sleep',
    quiz: {
      type: 'multiple-choice',
      options: ['to eat', 'to walk', 'to sleep', 'to drink']
    }
  },
  {
    category: 'verbs',
    spanish: 'caminar',
    english: 'to walk',
    quiz: {
      type: 'multiple-choice',
      options: ['to run', 'to walk', 'to jump', 'to dance']
    }
  },
  {
    category: 'verbs',
    spanish: 'hablar',
    english: 'to speak',
    quiz: {
      type: 'multiple-choice',
      options: ['to listen', 'to speak', 'to read', 'to write']
    }
  }
];

export const getCategories = (): string[] => {
  return [...new Set(flashcards.map(card => card.category))];
};

export const getCardsByCategory = (category: string): Flashcard[] => {
  return flashcards.filter(card => card.category === category);
}; 