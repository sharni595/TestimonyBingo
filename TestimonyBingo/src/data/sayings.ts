// Placeholder testimony sayings - will be replaced with actual data
export const testimonySayings: string[] = [
  "I know this church is true",
  "I'd like to bear my testimony",
  "Beyond a shadow of a doubt",
  "I know the Book of Mormon is true",
  "In the name of Jesus Christ, Amen",
  "I'm grateful for my family",
  "The prophet has spoken",
  "I know Joseph Smith was a prophet",
  "I felt the Spirit",
  "God answers prayers",
  "Read your scriptures daily",
  "Pay your tithing",
  "The temple is sacred",
  "Follow the prophet",
  "Keep the commandments",
  "I love my mission",
  "Returned missionary",
  "Seminary helped me",
  "Girls camp changed my life",
  "Youth conference",
  "The Atonement is real",
  "I know God lives",
  "Prayer works",
  "Faith without works is dead",
  "Choose the right",
  "The Spirit testified",
  "Eternal families",
  "We can be together forever",
  "Temple marriage",
  "Food storage",
  "Preparedness",
  "Home teaching",
  "Visiting teaching",
  "Service brings joy",
  "Love one another"
];

// Fisher-Yates shuffle algorithm
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Generate a random bingo card with 24 unique sayings + 1 free space
export function generateBingoCard(): string[] {
  const shuffled = shuffleArray(testimonySayings);
  const selected = shuffled.slice(0, 24);

  // Insert FREE space at position 12 (center of 5x5 grid)
  selected.splice(12, 0, "FREE");

  return selected;
}
