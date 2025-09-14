import { Level } from '../types/game';

export const gameLevels: Level[] = [
  {
    id: 1,
    title: "Normal Vision",
    condition: "normal",
    correctLens: null,
    description: "Light bends through the cornea and lens to focus perfectly on the retina.",
    explanation: "In normal vision, the eye's natural lens focuses light rays perfectly on the retina. No corrective lens is needed! The cornea and lens work together to bend light rays so they converge exactly on the retina.",
    funFact: "Only about 35% of people have perfect vision without glasses or contact lenses!"
  },
  {
    id: 2,
    title: "Myopia (Nearsightedness)",
    condition: "myopia",
    correctLens: "concave",
    description: "The eyeball is too long, causing light to focus in front of the retina.",
    explanation: "In myopia, the eyeball is too long or the cornea is too curved. A concave lens spreads out light rays before they enter the eye, moving the focus point back to the retina for clear distant vision.",
    funFact: "30% of people worldwide have myopia, and this number is rapidly increasing due to increased screen time and indoor activities!"
  },
  {
    id: 3,
    title: "Hyperopia (Farsightedness)",
    condition: "hyperopia",
    correctLens: "convex",
    description: "The eyeball is too short, causing light to focus behind the retina.",
    explanation: "In hyperopia, the eyeball is too short or the cornea is too flat. A convex lens converges light rays before they enter the eye, moving the focus point forward to the retina for clear near vision.",
    funFact: "Hyperopia is very common in children but often corrects with age as the eye grows!"
  },
  {
    id: 4,
    title: "Astigmatism",
    condition: "astigmatism",
    correctLens: "cylindrical",
    description: "The cornea is irregularly shaped, causing light to bend unevenly and blur vision.",
    explanation: "Astigmatism happens when the cornea is irregularly shaped, like a football instead of a basketball. A cylindrical lens corrects this by focusing light differently in different directions, creating a single clear focus point.",
    funFact: "Astigmatism can cause headaches and blurry text if untreated. Nearly everyone has some degree of it!"
  },
  {
    id: 5,
    title: "Final Challenge - Mixed Conditions",
    condition: "myopia",
    correctLens: "concave",
    description: "Final test! This patient has trouble seeing distant objects clearly. Which lens will help?",
    explanation: "Excellent work! You've mastered the basics of vision correction. Understanding how light travels through the eye and how lenses correct vision problems is fundamental to helping people see clearly.",
    funFact: "Vision correction has been around for over 700 years! The first eyeglasses were invented in Italy around 1286, and they've been improving lives ever since."
  }
];