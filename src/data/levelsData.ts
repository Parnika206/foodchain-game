export interface Organism {
  id: string;
  name: string;
  emoji: string;
  description: string;
  type: 'producer' | 'primary-consumer' | 'secondary-consumer';
  position: number;
}

export interface Level {
  id: number;
  name: string;
  ecosystem: string;
  background: string;
  organisms: Organism[];
  facts: string[];
  quiz: QuizQuestion[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const levels: Level[] = [
  {
    id: 1,
    name: "Grassland Adventure",
    ecosystem: "grassland",
    background: "from-green-400 via-green-500 to-green-600",
    organisms: [
      {
        id: "grass",
        name: "Grass",
        emoji: "🌱",
        description: "Green plants that make their own food using sunlight",
        type: "producer",
        position: 1
      },
      {
        id: "rabbit", 
        name: "Rabbit",
        emoji: "🐇",
        description: "Small herbivore that loves eating plants",
        type: "primary-consumer",
        position: 2
      },
      {
        id: "fox",
        name: "Fox",
        emoji: "🦊", 
        description: "Clever carnivore that hunts small animals",
        type: "secondary-consumer",
        position: 3
      }
    ],
    facts: [
      "Producers like grass make their own food using sunlight!",
      "Herbivores like rabbits eat only plants.",
      "Carnivores like foxes eat other animals."
    ],
    quiz: [
      {
        question: "Which one is the producer in this chain?",
        options: ["Grass", "Rabbit", "Fox"],
        correct: 0,
        explanation: "Grass is a producer because it makes its own food using sunlight!"
      },
      {
        question: "What do herbivores eat?",
        options: ["Other animals", "Plants only", "Both plants and animals"],
        correct: 1,
        explanation: "Herbivores like rabbits eat only plants and vegetables."
      }
    ]
  },
  {
    id: 2,
    name: "Forest Discovery", 
    ecosystem: "forest",
    background: "from-green-600 via-green-700 to-green-800",
    organisms: [
      {
        id: "leaves",
        name: "Tree Leaves",
        emoji: "🍃",
        description: "Green leaves that capture sunlight to make food",
        type: "producer", 
        position: 1
      },
      {
        id: "deer",
        name: "Deer", 
        emoji: "🦌",
        description: "Graceful herbivore that feeds on leaves and grass",
        type: "primary-consumer",
        position: 2
      },
      {
        id: "tiger",
        name: "Tiger",
        emoji: "🐅",
        description: "Powerful predator at the top of the food chain",
        type: "secondary-consumer", 
        position: 3
      }
    ],
    facts: [
      "Trees are the main producers in forest ecosystems!",
      "Deer are gentle herbivores that eat leaves and bark.",
      "Tigers are apex predators in the forest."
    ],
    quiz: [
      {
        question: "What will happen if deer disappear from the forest?",
        options: ["Nothing will change", "Tigers will have no food", "More trees will grow"],
        correct: 2,
        explanation: "Without deer eating the leaves, more trees and plants will grow!"
      },
      {
        question: "Which animal is at the top of this food chain?",
        options: ["Deer", "Tiger", "Tree Leaves"],
        correct: 1,
        explanation: "Tigers are apex predators - they're at the top of the food chain!"
      }
    ]
  },
  {
    id: 3,
    name: "Ocean Explorer",
    ecosystem: "ocean", 
    background: "from-blue-400 via-blue-500 to-blue-600",
    organisms: [
      {
        id: "algae",
        name: "Algae",
        emoji: "🌊",
        description: "Tiny floating plants that live in water",
        type: "producer",
        position: 1
      },
      {
        id: "small-fish",
        name: "Small Fish",
        emoji: "🐟", 
        description: "Colorful fish that eat algae and plankton",
        type: "primary-consumer",
        position: 2
      },
      {
        id: "shark",
        name: "Shark",
        emoji: "🦈",
        description: "Large marine predator with sharp teeth",
        type: "secondary-consumer",
        position: 3
      }
    ],
    facts: [
      "Algae are the ocean's main producers!",
      "Small fish filter algae and plankton from water.",
      "Sharks are apex predators of the ocean."
    ],
    quiz: [
      {
        question: "What do algae need to make food?",
        options: ["Other fish", "Sunlight and water", "Shark teeth"],
        correct: 1, 
        explanation: "Algae need sunlight and water to make their own food, just like land plants!"
      },
      {
        question: "Why are sharks important in the ocean?",
        options: ["They eat algae", "They control fish populations", "They make oxygen"],
        correct: 1,
        explanation: "Sharks help control fish populations, keeping the ocean ecosystem balanced!"
      }
    ]
  },
  {
    id: 4,
    name: "Desert Challenge",
    ecosystem: "desert",
    background: "from-yellow-400 via-orange-400 to-red-400", 
    organisms: [
      {
        id: "cactus",
        name: "Cactus",
        emoji: "🌵",
        description: "Spiky desert plant that stores water in its stem",
        type: "producer",
        position: 1
      },
      {
        id: "mouse",
        name: "Desert Mouse", 
        emoji: "🐭",
        description: "Small rodent that nibbles on cactus fruits",
        type: "primary-consumer",
        position: 2
      },
      {
        id: "snake",
        name: "Snake",
        emoji: "🐍",
        description: "Slithering predator that hunts small animals",
        type: "secondary-consumer",
        position: 3
      }
    ],
    facts: [
      "Cactus plants can survive with very little water!",
      "Desert mice get water from the food they eat.",
      "Snakes are perfectly adapted to hot desert life."
    ],
    quiz: [
      {
        question: "How do cactus plants survive in the desert?",
        options: ["They drink lots of water", "They store water in their stems", "They don't need water"],
        correct: 1,
        explanation: "Cacti store water in their thick stems to survive long dry periods!"
      },
      {
        question: "What role does the snake play in this food chain?",
        options: ["Producer", "Primary consumer", "Secondary consumer"],
        correct: 2,
        explanation: "Snakes are secondary consumers because they eat other animals like mice!"
      }
    ]
  }
];