import { useState } from "react";
import { createBrowserRouter, RouterProvider, Link, useLocation } from "react-router";
import { 
  ShoppingCart, Mail, Phone, MapPin, DollarSign, Users, Heart, 
  TrendingDown, Sparkles, ChevronLeft, ChevronRight, Utensils, 
  AlertCircle, Apple, Wheat, Beef, Droplets, Info, Check, 
  HelpCircle, ChevronDown, ChevronUp, MessageCircle, Star, ThumbsUp 
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Checkbox } from "./components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Progress } from "./components/ui/progress";
import { Textarea } from "./components/ui/textarea";
import { Avatar, AvatarFallback } from "./components/ui/avatar";

// ============================================
// NAVBAR COMPONENT
// ============================================
function Navbar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <ShoppingCart className="w-8 h-8 text-emerald-600" />
            <span className="text-xl font-semibold text-gray-900">NutriGuide</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={`transition-colors ${isActive('/') ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
            >
              Accueil
            </Link>
            <Link 
              to="/forfaits" 
              className={`transition-colors ${isActive('/forfaits') ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
            >
              Forfaits
            </Link>
            <Link 
              to="/service" 
              className={`transition-colors ${isActive('/service') ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
            >
              Utiliser le service
            </Link>
            <Link 
              to="/assistance" 
              className={`transition-colors ${isActive('/assistance') ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
            >
              Assistance
            </Link>
            <Link 
              to="/avis" 
              className={`transition-colors ${isActive('/avis') ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
            >
              Avis
            </Link>
          </div>
          
          <Link 
            to="/service" 
            className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Commencer
          </Link>
        </div>
      </div>
    </nav>
  );
}

// ============================================
// FOOTER COMPONENT
// ============================================
function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShoppingCart className="w-6 h-6 text-emerald-500" />
              <span className="text-xl font-semibold text-white">NutriGuide</span>
            </div>
            <p className="text-sm">
              Bien manger n'a jamais été aussi simple.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-emerald-500 transition-colors">Accueil</Link></li>
              <li><Link to="/forfaits" className="hover:text-emerald-500 transition-colors">Forfaits</Link></li>
              <li><Link to="/service" className="hover:text-emerald-500 transition-colors">Utiliser le service</Link></li>
              <li><Link to="/assistance" className="hover:text-emerald-500 transition-colors">Assistance</Link></li>
              <li><Link to="/avis" className="hover:text-emerald-500 transition-colors">Avis</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Légal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Conditions d'utilisation</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Mentions légales</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">contact@nutriguide.ca</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">1-800-NUTRI-01</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Montréal, QC</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2026 NutriGuide. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// HOME PAGE
// ============================================
function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              NutriGuide
            </h1>
            <p className="text-2xl md:text-3xl text-emerald-600 mb-8">
              Bien manger n'a jamais été aussi simple.
            </p>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Comparez automatiquement les prix de toutes les épiceries et trouvez les meilleures offres 
              adaptées à vos besoins nutritionnels et votre budget.
            </p>
            <div className="flex gap-4 justify-center">
              <Link 
                to="/service" 
                className="bg-emerald-600 text-white px-8 py-4 rounded-lg text-lg hover:bg-emerald-700 transition-colors"
              >
                Commencer gratuitement
              </Link>
              <Link 
                to="/forfaits" 
                className="bg-white text-emerald-600 border-2 border-emerald-600 px-8 py-4 rounded-lg text-lg hover:bg-emerald-50 transition-colors"
              >
                Voir les forfaits
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Pourquoi choisir NutriGuide ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <TrendingDown className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Économisez jusqu'à 40%
              </h3>
              <p className="text-gray-600">
                Notre algorithme compare automatiquement les prix de toutes les épiceries pour vous faire économiser sur chaque achat.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Adapté à vos besoins
              </h3>
              <p className="text-gray-600">
                Configurez vos préférences alimentaires, allergies et intolérances pour des recommandations personnalisées.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Simple et rapide
              </h3>
              <p className="text-gray-600">
                En quelques clics, obtenez votre liste d'épicerie optimisée avec les meilleurs prix du marché.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Comment ça fonctionne ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Configurez vos préférences
              </h3>
              <p className="text-gray-600">
                Indiquez le nombre de personnes, les diètes et les allergies.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Sélectionnez vos produits
              </h3>
              <p className="text-gray-600">
                Choisissez vos produits préférés ou laissez-nous vous suggérer.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Comparez les prix
              </h3>
              <p className="text-gray-600">
                Notre système analyse les prix de toutes les épiceries en temps réel.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Économisez !
              </h3>
              <p className="text-gray-600">
                Recevez votre liste optimisée et faites vos courses au meilleur prix.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Prêt à économiser sur vos courses ?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Rejoignez des milliers de familles qui économisent chaque semaine avec NutriGuide.
          </p>
          <Link 
            to="/service" 
            className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg text-lg hover:bg-emerald-700 transition-colors"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// ============================================
// PRICING PAGE
// ============================================
function Pricing() {
  const plans = [
    {
      name: "Gratuit",
      price: "0",
      description: "Pour découvrir NutriGuide",
      features: [
        "Comparaison de base des prix",
        "3 listes par mois",
        "Accès aux épiceries principales",
        "Support par email"
      ],
      buttonText: "Commencer gratuitement",
      buttonVariant: "outline" as const
    },
    {
      name: "Famille",
      price: "9.99",
      description: "Pour les familles économes",
      features: [
        "Comparaison illimitée des prix",
        "Listes d'épicerie illimitées",
        "Toutes les épiceries incluses",
        "Gestion des allergies et intolérances",
        "Plans de repas hebdomadaires",
        "Support prioritaire",
        "Notifications des promotions"
      ],
      buttonText: "Choisir Famille",
      buttonVariant: "primary" as const,
      popular: true
    },
    {
      name: "Premium",
      price: "19.99",
      description: "Pour les gourmets organisés",
      features: [
        "Tout du forfait Famille",
        "Suggestions de recettes personnalisées",
        "Analyse nutritionnelle complète",
        "Livraison à domicile intégrée",
        "Planification mensuelle des repas",
        "Conseils nutritionnels personnalisés",
        "Support 24/7",
        "Accès anticipé aux nouvelles fonctionnalités"
      ],
      buttonText: "Choisir Premium",
      buttonVariant: "outline" as const
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Nos forfaits
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choisissez le forfait qui correspond à vos besoins et commencez à économiser dès aujourd'hui.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-xl p-8 border-2 ${
                  plan.popular ? 'border-emerald-600 shadow-xl scale-105' : 'border-gray-200 shadow-sm'
                } relative`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Plus populaire
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600">$ / mois</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/service"
                  className={`w-full block text-center py-3 rounded-lg font-semibold transition-colors ${
                    plan.buttonVariant === 'primary'
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-white text-emerald-600 border-2 border-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-gray-600 mb-4">
              Tous les forfaits incluent une période d'essai de 14 jours sans engagement.
            </p>
            <Link to="/assistance" className="text-emerald-600 hover:text-emerald-700 font-semibold">
              Des questions ? Contactez notre équipe →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// ============================================
// SERVICE PAGE - TYPES & DATA
// ============================================
interface Person {
  id: string;
  type: 'adulte' | 'adolescent' | 'enfant';
  age: string;
  poids: string;
}

interface Preferences {
  numPeople: number;
  people: Person[];
  diet: string;
  allergies: string[];
  intolerances: string[];
  preferredProducts: string[];
}

const ALLERGIES_OPTIONS = [
  "Arachides", "Noix", "Lait", "Œufs", "Soja", "Blé", "Poisson", "Fruits de mer", "Sésame"
];

const INTOLERANCES_OPTIONS = [
  "Lactose", "Gluten", "Fructose", "Histamine", "Fodmap"
];

const DIET_OPTIONS = [
  { value: "omnivore", label: "Omnivore" },
  { value: "vegetarien", label: "Végétarien" },
  { value: "vegetalien", label: "Végétalien / Vegan" },
  { value: "pescetarien", label: "Pescétarien" },
  { value: "sans-gluten", label: "Sans gluten" },
  { value: "cetogene", label: "Cétogène" },
  { value: "paleo", label: "Paléo" }
];

const generateGroceryList = (numPeople: number, diet: string) => {
  const basePortions = {
    vegetables: 7 * 5,
    fruits: 7 * 3,
    wholegrains: 7 * 3,
    proteins: 7 * 2
  };

  const portions = {
    vegetables: basePortions.vegetables * numPeople,
    fruits: basePortions.fruits * numPeople,
    wholegrains: basePortions.wholegrains * numPeople,
    proteins: basePortions.proteins * numPeople
  };

  const items = [
    { name: "Brocoli frais (3 têtes)", price: [5.97, 6.47, 5.47, 5.27], category: "vegetables" },
    { name: "Carottes (2kg)", price: [4.99, 5.49, 4.49, 4.29], category: "vegetables" },
    { name: "Épinards frais (paquet)", price: [3.99, 4.29, 3.79, 3.59], category: "vegetables" },
    { name: "Poivrons mélangés (3)", price: [5.49, 5.99, 4.99, 4.79], category: "vegetables" },
    { name: "Tomates (1kg)", price: [3.49, 3.79, 3.19, 2.99], category: "vegetables" },
    { name: "Laitue romaine", price: [2.99, 3.29, 2.79, 2.59], category: "vegetables" },
    { name: "Concombre (2)", price: [2.49, 2.79, 2.29, 2.09], category: "vegetables" },
    { name: "Chou-fleur", price: [4.49, 4.99, 4.29, 3.99], category: "vegetables" },
    { name: "Pommes (2kg)", price: [5.99, 6.49, 5.49, 5.29], category: "fruits" },
    { name: "Bananes (2kg)", price: [2.99, 3.29, 2.79, 2.59], category: "fruits" },
    { name: "Oranges (2kg)", price: [4.99, 5.49, 4.49, 4.29], category: "fruits" },
    { name: "Fraises (paquet)", price: [3.99, 4.49, 3.79, 3.59], category: "fruits" },
    { name: "Bleuets (paquet)", price: [4.49, 4.99, 4.29, 3.99], category: "fruits" },
    { name: "Raisins (1kg)", price: [5.49, 5.99, 5.29, 4.99], category: "fruits" },
    { name: "Pain 100% grains entiers", price: [3.99, 4.29, 3.49, 3.29], category: "wholegrains" },
    { name: "Riz brun (2kg)", price: [8.99, 9.49, 7.99, 7.49], category: "wholegrains" },
    { name: "Quinoa (1kg)", price: [9.99, 10.49, 9.49, 8.99], category: "wholegrains" },
    { name: "Avoine (1kg)", price: [5.49, 5.99, 4.99, 4.79], category: "wholegrains" },
    { name: "Pâtes grains entiers (1kg)", price: [4.99, 5.49, 4.49, 4.29], category: "wholegrains" },
    ...(diet !== "vegetalien" ? [
      { name: diet === "vegetarien" ? "Tofu ferme (400g)" : "Poulet (1.5kg)", 
        price: diet === "vegetarien" ? [3.99, 4.29, 3.79, 3.59] : [14.99, 15.99, 13.99, 13.49], 
        category: "proteins" },
      { name: diet === "vegetarien" ? "Fromage faible en gras (500g)" : "Saumon frais (500g)", 
        price: diet === "vegetarien" ? [7.99, 8.49, 7.49, 7.29] : [12.99, 13.99, 11.99, 11.49], 
        category: "proteins" },
    ] : []),
    { name: "Lentilles sèches (900g)", price: [3.99, 4.29, 3.79, 3.59], category: "proteins" },
    { name: "Pois chiches en conserve (3x540ml)", price: [4.99, 5.49, 4.49, 4.29], category: "proteins" },
    { name: "Tofu ferme (800g)", price: [5.99, 6.49, 5.49, 5.29], category: "proteins" },
    { name: "Beurre d'arachide naturel (1kg)", price: [7.99, 8.49, 7.49, 7.29], category: "proteins" },
    { name: "Œufs (2 douzaines)", price: [9.98, 10.58, 8.98, 8.58], category: "proteins" },
    { name: "Yogourt grec nature (1kg)", price: [6.99, 7.49, 6.49, 6.29], category: "proteins" },
    { name: "Lait écrémé ou 1% (4L)", price: [7.98, 8.58, 7.38, 7.18], category: "dairy" },
    { name: "Boisson de soya enrichie (2L)", price: [4.99, 5.49, 4.49, 4.29], category: "dairy" },
  ];

  const stores = ["IGA", "Metro", "Maxi", "Super C"];
  
  return stores.map((storeName, storeIndex) => {
    const storeItems = items.map(item => ({
      name: item.name,
      price: item.price[storeIndex],
      category: item.category
    }));
    
    const total = storeItems.reduce((sum, item) => sum + item.price, 0);
    const baseTotal = items.reduce((sum, item) => sum + item.price[0], 0);
    
    return {
      name: storeName,
      total: parseFloat(total.toFixed(2)),
      savings: parseFloat((baseTotal - total).toFixed(2)),
      items: storeItems,
      portions
    };
  });
};

// ============================================
// SERVICE PAGE
// ============================================
function Service() {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<Preferences>({
    numPeople: 1,
    people: [{ id: '1', type: 'adulte', age: '', poids: '' }],
    diet: '',
    allergies: [],
    intolerances: [],
    preferredProducts: []
  });

  const handleNumPeopleChange = (value: number) => {
    const newPeople = Array.from({ length: value }, (_, i) => 
      preferences.people[i] || {
        id: String(i + 1),
        type: 'adulte' as const,
        age: '',
        poids: ''
      }
    );
    setPreferences({ ...preferences, numPeople: value, people: newPeople });
  };

  const updatePerson = (id: string, field: keyof Person, value: string) => {
    setPreferences({
      ...preferences,
      people: preferences.people.map(p => 
        p.id === id ? { ...p, [field]: value } : p
      )
    });
  };

  const toggleAllergy = (allergy: string) => {
    setPreferences({
      ...preferences,
      allergies: preferences.allergies.includes(allergy)
        ? preferences.allergies.filter(a => a !== allergy)
        : [...preferences.allergies, allergy]
    });
  };

  const toggleIntolerance = (intolerance: string) => {
    setPreferences({
      ...preferences,
      intolerances: preferences.intolerances.includes(intolerance)
        ? preferences.intolerances.filter(i => i !== intolerance)
        : [...preferences.intolerances, intolerance]
    });
  };

  const nextStep = () => setStep(Math.min(step + 1, 5));
  const prevStep = () => setStep(Math.max(step - 1, 1));

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="numPeople">Nombre de personnes</Label>
              <Input
                id="numPeople"
                type="number"
                min="1"
                max="10"
                value={preferences.numPeople}
                onChange={(e) => handleNumPeopleChange(parseInt(e.target.value) || 1)}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="diet">Type de diète</Label>
              <Select value={preferences.diet} onValueChange={(value) => setPreferences({ ...preferences, diet: value })}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Sélectionnez votre diète" />
                </SelectTrigger>
                <SelectContent>
                  {DIET_OPTIONS.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Détails pour chaque personne</h3>
            {preferences.people.map((person, index) => (
              <Card key={person.id}>
                <CardHeader>
                  <CardTitle>Personne {index + 1}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Type</Label>
                    <Select 
                      value={person.type} 
                      onValueChange={(value: 'adulte' | 'adolescent' | 'enfant') => updatePerson(person.id, 'type', value)}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="adulte">Adulte</SelectItem>
                        <SelectItem value="adolescent">Adolescent</SelectItem>
                        <SelectItem value="enfant">Enfant</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Âge</Label>
                    <Input
                      type="number"
                      value={person.age}
                      onChange={(e) => updatePerson(person.id, 'age', e.target.value)}
                      placeholder="Âge en années"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label>Poids (kg)</Label>
                    <Input
                      type="number"
                      value={person.poids}
                      onChange={(e) => updatePerson(person.id, 'poids', e.target.value)}
                      placeholder="Poids en kg"
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Allergies</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {ALLERGIES_OPTIONS.map((allergy) => (
                  <div key={allergy} className="flex items-center space-x-2">
                    <Checkbox
                      id={`allergy-${allergy}`}
                      checked={preferences.allergies.includes(allergy)}
                      onCheckedChange={() => toggleAllergy(allergy)}
                    />
                    <label
                      htmlFor={`allergy-${allergy}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {allergy}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Intolérances</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {INTOLERANCES_OPTIONS.map((intolerance) => (
                  <div key={intolerance} className="flex items-center space-x-2">
                    <Checkbox
                      id={`intolerance-${intolerance}`}
                      checked={preferences.intolerances.includes(intolerance)}
                      onCheckedChange={() => toggleIntolerance(intolerance)}
                    />
                    <label
                      htmlFor={`intolerance-${intolerance}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {intolerance}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Produits en préférence (optionnel)</h3>
            <p className="text-gray-600">
              Ajoutez des produits spécifiques que vous préférez acheter.
            </p>
            <div className="space-y-3">
              {[0, 1, 2, 3, 4].map((index) => (
                <Input
                  key={index}
                  placeholder={`Produit ${index + 1}`}
                  value={preferences.preferredProducts[index] || ''}
                  onChange={(e) => {
                    const newProducts = [...preferences.preferredProducts];
                    newProducts[index] = e.target.value;
                    setPreferences({ ...preferences, preferredProducts: newProducts });
                  }}
                />
              ))}
            </div>
          </div>
        );

      case 5:
        const groceryStores = generateGroceryList(preferences.numPeople, preferences.diet);
        const portions = groceryStores[0].portions;
        
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Résultats de la comparaison
              </h3>
              <p className="text-gray-600">
                Voici les meilleurs prix pour votre liste d'épicerie hebdomadaire basée sur le Guide alimentaire canadien
              </p>
            </div>

            <Card className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-200">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Info className="w-6 h-6 text-emerald-600" />
                  <div>
                    <CardTitle className="text-emerald-900">
                      Selon le Guide alimentaire canadien
                    </CardTitle>
                    <CardDescription className="text-emerald-700">
                      Cette liste respecte les recommandations pour {preferences.numPeople} {preferences.numPeople > 1 ? 'personnes' : 'personne'}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <Apple className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Légumes et fruits</h4>
                        <p className="text-sm text-gray-600">50% de vos repas</p>
                      </div>
                    </div>
                    <Progress value={100} className="h-2 bg-green-100" />
                    <p className="text-sm text-gray-600 mt-2">
                      {portions.vegetables + portions.fruits} portions/semaine
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-amber-100 p-2 rounded-full">
                        <Wheat className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Grains entiers</h4>
                        <p className="text-sm text-gray-600">25% de vos repas</p>
                      </div>
                    </div>
                    <Progress value={100} className="h-2 bg-amber-100" />
                    <p className="text-sm text-gray-600 mt-2">
                      {portions.wholegrains} portions/semaine
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-red-100 p-2 rounded-full">
                        <Beef className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Protéines</h4>
                        <p className="text-sm text-gray-600">25% de vos repas</p>
                      </div>
                    </div>
                    <Progress value={100} className="h-2 bg-red-100" />
                    <p className="text-sm text-gray-600 mt-2">
                      {portions.proteins} portions/semaine
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Droplets className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Hydratation</h4>
                        <p className="text-sm text-gray-600">Boisson principale : eau</p>
                      </div>
                    </div>
                    <Progress value={100} className="h-2 bg-blue-100" />
                    <p className="text-sm text-gray-600 mt-2">
                      Inclus lait/boissons végétales enrichies
                    </p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-emerald-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Points clés du Guide alimentaire</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>Privilégier les aliments à grains entiers plutôt que les grains raffinés</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>Choisir des protéines végétales plus souvent (légumineuses, noix, tofu)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>Limiter les aliments hautement transformés</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-0.5">✓</span>
                      <span>Faire de l'eau votre boisson de choix</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {groceryStores.map((store, index) => (
                <Card key={store.name} className={index === 3 ? 'border-2 border-emerald-600' : ''}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{store.name}</CardTitle>
                      {index === 3 && (
                        <span className="bg-emerald-600 text-white text-xs px-2 py-1 rounded-full">
                          Meilleur prix
                        </span>
                      )}
                    </div>
                    <CardDescription>
                      {store.savings > 0 ? (
                        <span className="text-emerald-600 font-semibold">
                          Économie de {store.savings.toFixed(2)} $
                        </span>
                      ) : store.savings < 0 ? (
                        <span className="text-red-600 font-semibold">
                          +{Math.abs(store.savings).toFixed(2)} $ plus cher
                        </span>
                      ) : (
                        <span className="text-gray-600">Prix de référence</span>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-gray-900">
                          {store.total.toFixed(2)}
                        </span>
                        <span className="text-gray-600">$ / semaine</span>
                      </div>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {['vegetables', 'fruits', 'wholegrains', 'proteins', 'dairy'].map(category => {
                        const categoryItems = store.items.filter(item => item.category === category);
                        if (categoryItems.length === 0) return null;
                        
                        const categoryNames: Record<string, string> = {
                          vegetables: '🥦 Légumes',
                          fruits: '🍎 Fruits',
                          wholegrains: '🌾 Grains entiers',
                          proteins: '🥚 Protéines',
                          dairy: '💧 Produits laitiers/substituts'
                        };
                        
                        return (
                          <div key={category} className="border-t pt-2 first:border-t-0 first:pt-0">
                            <p className="text-xs font-semibold text-gray-500 mb-1">
                              {categoryNames[category]}
                            </p>
                            {categoryItems.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-sm pl-2">
                                <span className="text-gray-700">{item.name}</span>
                                <span className="text-gray-900 font-medium">{item.price.toFixed(2)} $</span>
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200">
              <div className="flex items-start gap-4">
                <DollarSign className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Économie potentielle annuelle
                  </h4>
                  <p className="text-gray-700">
                    En choisissant Super C, vous pourriez économiser jusqu'à{' '}
                    <span className="font-bold text-emerald-600">
                      {(groceryStores[3].savings * 52).toFixed(2)} $
                    </span> par année tout en respectant le Guide alimentaire canadien !
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-20 bg-gray-50 min-h-[calc(100vh-4rem)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div key={s} className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        s === step
                          ? 'bg-emerald-600 text-white'
                          : s < step
                          ? 'bg-emerald-200 text-emerald-800'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {s}
                    </div>
                    <div className="text-xs mt-2 text-center text-gray-600">
                      {s === 1 && 'Configuration'}
                      {s === 2 && 'Personnes'}
                      {s === 3 && 'Restrictions'}
                      {s === 4 && 'Préférences'}
                      {s === 5 && 'Résultats'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full transition-all duration-300"
                  style={{ width: `${(step / 5) * 100}%` }}
                />
              </div>
            </div>

            <div className="min-h-[400px]">
              {renderStep()}
            </div>

            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <Button
                onClick={prevStep}
                disabled={step === 1}
                variant="outline"
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Précédent
              </Button>
              <Button
                onClick={nextStep}
                disabled={step === 5}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700"
              >
                {step === 4 ? 'Voir les résultats' : 'Suivant'}
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// ============================================
// SUPPORT PAGE
// ============================================
const FAQ_ITEMS = [
  {
    question: "Comment fonctionne la comparaison des prix ?",
    answer: "Notre système analyse en temps réel les prix de toutes les grandes chaînes d'épiceries du Québec. Nous comparons les produits équivalents et vous présentons les meilleures options en fonction de vos préférences alimentaires et de votre budget."
  },
  {
    question: "À quelle fréquence les prix sont-ils mis à jour ?",
    answer: "Les prix sont mis à jour quotidiennement pour vous garantir les informations les plus précises. Certaines promotions sont mises à jour en temps réel."
  },
  {
    question: "Puis-je annuler mon abonnement à tout moment ?",
    answer: "Oui, absolument ! Vous pouvez annuler votre abonnement à tout moment sans frais ni pénalité. Votre accès restera actif jusqu'à la fin de votre période de facturation."
  },
  {
    question: "Quelles épiceries sont incluses dans la comparaison ?",
    answer: "Nous comparons les prix de IGA, Metro, Maxi, Super C, Provigo, Walmart et plusieurs autres épiceries. Notre réseau s'étend à travers tout le Québec."
  },
  {
    question: "Comment gérez-vous les allergies et intolérances ?",
    answer: "Vous pouvez configurer vos allergies et intolérances dans votre profil. Notre système filtrera automatiquement tous les produits qui contiennent ces allergènes et ne vous proposera que des alternatives sûres."
  },
  {
    question: "Puis-je partager mon compte avec ma famille ?",
    answer: "Oui ! Le forfait Famille permet de créer plusieurs profils pour chaque membre de votre famille, chacun avec ses propres préférences alimentaires."
  },
  {
    question: "Les économies affichées sont-elles réelles ?",
    answer: "Absolument ! Nous calculons les économies en comparant le panier total chez chaque épicerie. Les montants affichés représentent les économies réelles que vous réaliseriez en choisissant l'option la moins chère."
  },
  {
    question: "Puis-je imprimer ma liste d'épicerie ?",
    answer: "Oui, vous pouvez imprimer votre liste d'épicerie ou l'exporter en PDF. Vous pouvez également la recevoir par email ou l'ajouter à votre application de notes préférée."
  }
];

function Support() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Centre d'assistance
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous sommes là pour vous aider. Consultez notre FAQ ou contactez-nous directement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle>Email</CardTitle>
                <CardDescription>Réponse sous 24h</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-600 font-semibold">contact@nutriguide.ca</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle>Téléphone</CardTitle>
                <CardDescription>Lun-Ven 9h-17h</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-600 font-semibold">1-800-NUTRI-01</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <CardTitle>Chat en direct</CardTitle>
                <CardDescription>Disponible maintenant</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  Démarrer le chat
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <HelpCircle className="w-8 h-8 text-emerald-600" />
              <h2 className="text-3xl font-bold text-gray-900">
                Questions fréquentes
              </h2>
            </div>

            <div className="space-y-4">
              {FAQ_ITEMS.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-4">
                      {item.question}
                    </span>
                    {expandedFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {expandedFAQ === index && (
                    <div className="px-6 pb-6 text-gray-700">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Envoyez-nous un message
            </h2>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Message envoyé !
                </h3>
                <p className="text-gray-700">
                  Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-8 space-y-6">
                <div>
                  <Label htmlFor="name">Nom complet</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Adresse email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="subject">Sujet</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                >
                  Envoyer le message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// ============================================
// REVIEWS PAGE
// ============================================
interface Review {
  id: string;
  name: string;
  initials: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
  location: string;
}

const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Marie Tremblay',
    initials: 'MT',
    rating: 5,
    date: '5 février 2026',
    comment: "NutriGuide a complètement transformé ma façon de faire l'épicerie ! J'économise en moyenne 50$ par semaine et je mange mieux. L'interface est simple et les suggestions sont toujours pertinentes.",
    helpful: 24,
    location: 'Montréal, QC'
  },
  {
    id: '2',
    name: 'Jean-François Gagnon',
    initials: 'JG',
    rating: 5,
    date: '2 février 2026',
    comment: "En tant que père de 3 enfants, ce service est une bouée de sauvetage. La gestion des allergies alimentaires est excellente et les comparaisons de prix sont précises. Je recommande fortement !",
    helpful: 18,
    location: 'Québec, QC'
  },
  {
    id: '3',
    name: 'Sophie Leblanc',
    initials: 'SL',
    rating: 4,
    date: '30 janvier 2026',
    comment: "Très bon service ! Les économies sont réelles et appréciables. Seul petit bémol : j'aimerais voir plus d'épiceries locales dans les comparaisons. Mais dans l'ensemble, je suis très satisfaite.",
    helpful: 12,
    location: 'Laval, QC'
  },
  {
    id: '4',
    name: 'Marc Dumont',
    initials: 'MD',
    rating: 5,
    date: '28 janvier 2026',
    comment: "Excellent outil pour suivre un régime végétarien tout en respectant mon budget. Les suggestions de recettes sont un plus appréciable. Bravo à l'équipe !",
    helpful: 15,
    location: 'Sherbrooke, QC'
  },
  {
    id: '5',
    name: 'Isabelle Roy',
    initials: 'IR',
    rating: 5,
    date: '25 janvier 2026',
    comment: "Je suis nutritionniste et je recommande NutriGuide à mes clients. C'est un excellent moyen de bien manger sans se ruiner. Les fonctionnalités d'analyse nutritionnelle sont très utiles.",
    helpful: 31,
    location: 'Gatineau, QC'
  },
  {
    id: '6',
    name: 'Patrick Fortin',
    initials: 'PF',
    rating: 4,
    date: '22 janvier 2026',
    comment: "Super service ! J'apprécie particulièrement la comparaison en temps réel. Quelques bugs mineurs sur l'application mobile, mais rien de majeur. Les économies valent vraiment le coup.",
    helpful: 9,
    location: 'Trois-Rivières, QC'
  }
];

function Reviews() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [reviews, setReviews] = useState(REVIEWS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: Review = {
      id: String(reviews.length + 1),
      name: formData.name,
      initials: formData.name.split(' ').map(n => n[0]).join('').toUpperCase(),
      rating: formData.rating,
      date: 'Aujourd\'hui',
      comment: formData.comment,
      helpful: 0,
      location: 'Québec, QC'
    };
    setReviews([newReview, ...reviews]);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', rating: 5, comment: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleHelpful = (id: string) => {
    setReviews(reviews.map(review => 
      review.id === id 
        ? { ...review, helpful: review.helpful + 1 }
        : review
    ));
  };

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const ratingCounts = [5, 4, 3, 2, 1].map(rating => 
    reviews.filter(r => r.rating === rating).length
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Avis de nos clients
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez ce que nos utilisateurs pensent de NutriGuide
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-8 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="text-center md:text-left">
                <div className="text-6xl font-bold text-gray-900 mb-2">
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 ${
                        star <= Math.round(averageRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-600">
                  Basé sur {reviews.length} avis
                </p>
              </div>

              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((rating, index) => (
                  <div key={rating} className="flex items-center gap-4">
                    <div className="flex items-center gap-1 w-24">
                      <span className="text-sm text-gray-700">{rating}</span>
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    </div>
                    <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-yellow-400 h-full"
                        style={{ width: `${(ratingCounts[index] / reviews.length) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12 text-right">
                      {ratingCounts[index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Tous les avis
              </h2>
              
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback className="bg-emerald-100 text-emerald-700">
                            {review.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{review.name}</CardTitle>
                          <CardDescription>{review.location}</CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{review.comment}</p>
                    <button
                      onClick={() => handleHelpful(review.id)}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                    >
                      <ThumbsUp className="w-4 h-4" />
                      Utile ({review.helpful})
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Laissez votre avis
                </h2>

                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center">
                    <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Star className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Merci pour votre avis !
                    </h3>
                    <p className="text-sm text-gray-700">
                      Votre avis a été publié avec succès.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                    <div>
                      <Label htmlFor="review-name">Nom</Label>
                      <Input
                        id="review-name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="review-email">Email</Label>
                      <Input
                        id="review-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label>Note</Label>
                      <div className="flex gap-2 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setFormData({ ...formData, rating: star })}
                            className="focus:outline-none"
                          >
                            <Star
                              className={`w-8 h-8 cursor-pointer transition-colors ${
                                star <= formData.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300 hover:text-yellow-400'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="review-comment">Votre avis</Label>
                      <Textarea
                        id="review-comment"
                        value={formData.comment}
                        onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                        required
                        rows={5}
                        className="mt-2"
                        placeholder="Partagez votre expérience avec NutriGuide..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700"
                    >
                      Publier l'avis
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// ============================================
// ROUTER CONFIGURATION
// ============================================
const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/forfaits",
    Component: Pricing,
  },
  {
    path: "/service",
    Component: Service,
  },
  {
    path: "/assistance",
    Component: Support,
  },
  {
    path: "/avis",
    Component: Reviews,
  },
]);

// ============================================
// MAIN APP COMPONENT
// ============================================
export default function App() {
  return <RouterProvider router={router} />;
}
