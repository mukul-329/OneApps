export type Category = {
  slug: string;
  name: string;
  description: string;
};

export type AppListing = {
  slug: string;
  name: string;
  category: string;
  url: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "entertainment",
    name: "Entertainment",
    description: "Streaming, music, and video platforms in one place."
  },
  {
    slug: "food",
    name: "Food",
    description: "Order meals and groceries from trusted delivery apps."
  },
  {
    slug: "shopping",
    name: "Shopping",
    description: "Browse marketplaces and stores without juggling tabs."
  },
  {
    slug: "travel",
    name: "Travel",
    description: "Book rides, flights, and hotels from a single launcher."
  },
  {
    slug: "payments",
    name: "Payments",
    description: "Keep payment and finance links grouped in one section."
  },
  {
    slug: "learning",
    name: "Learning",
    description: "Access learning platforms and productivity resources quickly."
  }
];

export const featuredApps: AppListing[] = [
  {
    slug: "netflix",
    name: "Netflix",
    category: "Entertainment",
    url: "https://www.netflix.com",
    description: "Stream movies and series from the official platform."
  },
  {
    slug: "spotify",
    name: "Spotify",
    category: "Entertainment",
    url: "https://www.spotify.com",
    description: "Listen to music and podcasts on the official site."
  },
  {
    slug: "swiggy",
    name: "Swiggy",
    category: "Food",
    url: "https://www.swiggy.com",
    description: "Order food and daily essentials from the official site."
  },
  {
    slug: "zomato",
    name: "Zomato",
    category: "Food",
    url: "https://www.zomato.com",
    description: "Discover restaurants and food delivery on the official site."
  },
  {
    slug: "amazon",
    name: "Amazon",
    category: "Shopping",
    url: "https://www.amazon.in",
    description: "Open the official marketplace for shopping and deals."
  },
  {
    slug: "makemytrip",
    name: "MakeMyTrip",
    category: "Travel",
    url: "https://www.makemytrip.com",
    description: "Plan travel from the official booking platform."
  }
];
