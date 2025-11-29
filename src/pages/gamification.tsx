import DashboardLayout from "../layouts/dashboard-layout";
import { Card, CardBody, CardHeader, Progress, Chip, Avatar } from "@heroui/react";
import { Trophy, Star, Award, TrendingUp, Users, Target, Zap, Gift } from "lucide-react";

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  points: number;
  completed: boolean;
}

interface Leaderboard {
  rank: number;
  name: string;
  city: string;
  points: number;
  vaccinated: boolean;
  avatar: string;
}

const userStats = {
  totalPoints: 850,
  level: 5,
  nextLevelPoints: 1000,
  rank: 127,
  badgesUnlocked: 8,
  totalBadges: 15
};

const badges: Badge[] = [
  {
    id: "1",
    name: "Premier Pas",
    description: "Créer votre compte Vacci+",
    icon: "🎯",
    unlocked: true,
    unlockedDate: "2024-09-15",
    rarity: "common"
  },
  {
    id: "2",
    name: "Protecteur",
    description: "Se faire vacciner contre la grippe",
    icon: "💉",
    unlocked: true,
    unlockedDate: "2024-10-15",
    rarity: "rare"
  },
  {
    id: "3",
    name: "Famille Protégée",
    description: "Vacciner toute sa famille",
    icon: "👨‍👩‍👧‍👦",
    unlocked: true,
    unlockedDate: "2024-10-20",
    rarity: "epic"
  },
  {
    id: "4",
    name: "Ambassadeur",
    description: "Parrainer 5 personnes",
    icon: "🌟",
    unlocked: false,
    rarity: "legendary"
  },
  {
    id: "5",
    name: "Régularité",
    description: "Se connecter 7 jours d'affilée",
    icon: "📅",
    unlocked: true,
    unlockedDate: "2024-11-01",
    rarity: "rare"
  },
  {
    id: "6",
    name: "Citoyen Modèle",
    description: "Signaler 10 symptômes pour aider la recherche",
    icon: "🏛️",
    unlocked: false,
    rarity: "epic"
  }
];

const challenges: Challenge[] = [
  {
    id: "1",
    title: "Partage ton expérience",
    description: "Partage ton expérience de vaccination sur les réseaux sociaux",
    progress: 0,
    total: 1,
    points: 50,
    completed: false
  },
  {
    id: "2",
    title: "Consulte tes alertes",
    description: "Consulte les alertes épidémiologiques 5 fois",
    progress: 3,
    total: 5,
    points: 100,
    completed: false
  },
  {
    id: "3",
    title: "Champion du mois",
    description: "Sois dans le top 100 de ta région ce mois-ci",
    progress: 127,
    total: 100,
    points: 200,
    completed: false
  }
];

const leaderboard: Leaderboard[] = [
  {
    rank: 1,
    name: "Sophie Martin",
    city: "Lyon",
    points: 2450,
    vaccinated: true,
    avatar: "https://i.pravatar.cc/150?img=1"
  },
  {
    rank: 2,
    name: "Pierre Durant",
    city: "Lyon",
    points: 2280,
    vaccinated: true,
    avatar: "https://i.pravatar.cc/150?img=3"
  },
  {
    rank: 3,
    name: "Claire Dubois",
    city: "Villeurbanne",
    points: 2150,
    vaccinated: true,
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    rank: 4,
    name: "Marc Lefevre",
    city: "Lyon",
    points: 1980,
    vaccinated: true,
    avatar: "https://i.pravatar.cc/150?img=7"
  },
  {
    rank: 5,
    name: "Julie Moreau",
    city: "Caluire",
    points: 1850,
    vaccinated: true,
    avatar: "https://i.pravatar.cc/150?img=9"
  }
];

export default function GamificationPage() {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "legendary":
        return "from-yellow-400 to-orange-500";
      case "epic":
        return "from-purple-400 to-pink-500";
      case "rare":
        return "from-blue-400 to-cyan-500";
      default:
        return "from-gray-400 to-gray-500";
    }
  };

  const progressToNextLevel = ((userStats.totalPoints / userStats.nextLevelPoints) * 100);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Mon Tableau de Bord</h1>
          <p className="text-default-600">
            Gagnez des points et débloquez des badges en protégeant votre santé
          </p>
        </div>

        {/* User Level Card */}
        <Card className="border border-primary/20 bg-gradient-to-r from-primary/10 to-primary/5 shadow-none">
          <CardBody className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Niveau {userStats.level}</h2>
                  <p className="text-sm text-default-600">
                    {userStats.totalPoints} / {userStats.nextLevelPoints} points
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Chip color="primary" variant="flat" size="lg" startContent={<Star className="w-4 h-4" />}>
                  {userStats.totalPoints} pts
                </Chip>
              </div>
            </div>
            <Progress
              value={progressToNextLevel}
              color="primary"
              className="mb-2"
              size="sm"
            />
            <p className="text-xs text-default-500">
              Plus que {userStats.nextLevelPoints - userStats.totalPoints} points pour atteindre le niveau {userStats.level + 1}
            </p>
          </CardBody>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-warning/10 rounded-lg">
                  <Trophy className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="text-xs text-default-600">Classement</p>
                  <p className="text-lg font-bold text-foreground">#{userStats.rank}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-success/10 rounded-lg">
                  <Award className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-xs text-default-600">Badges</p>
                  <p className="text-lg font-bold text-foreground">{userStats.badgesUnlocked}/{userStats.totalBadges}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-default-600">Série</p>
                  <p className="text-lg font-bold text-foreground">7 jours</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-danger/10 rounded-lg">
                  <Gift className="w-5 h-5 text-danger" />
                </div>
                <div>
                  <p className="text-xs text-default-600">Récompenses</p>
                  <p className="text-lg font-bold text-foreground">3 dispo</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Challenges */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-foreground" />
              <h2 className="text-xl font-bold text-foreground">Défis en cours</h2>
            </div>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-4">
              {challenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className="p-4 border border-default-200 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{challenge.title}</h3>
                      <p className="text-sm text-default-600 mb-2">{challenge.description}</p>
                      <Chip color="primary" variant="flat" size="sm" startContent={<Star className="w-3 h-3" />}>
                        +{challenge.points} points
                      </Chip>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-default-600">Progression</span>
                      <span className="font-medium text-foreground">{challenge.progress}/{challenge.total}</span>
                    </div>
                    <Progress
                      value={(challenge.progress / challenge.total) * 100}
                      color={challenge.completed ? "success" : "primary"}
                      size="sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Badges */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-foreground" />
              <h2 className="text-xl font-bold text-foreground">Collection de badges</h2>
            </div>
          </CardHeader>
          <CardBody className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    badge.unlocked
                      ? `bg-gradient-to-br ${getRarityColor(badge.rarity)} border-transparent`
                      : "bg-default-100 border-default-200 opacity-50"
                  }`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2">{badge.icon}</div>
                    <h3 className={`font-semibold mb-1 ${badge.unlocked ? "text-white" : "text-foreground"}`}>
                      {badge.name}
                    </h3>
                    <p className={`text-xs mb-2 ${badge.unlocked ? "text-white/80" : "text-default-600"}`}>
                      {badge.description}
                    </p>
                    {badge.unlocked && badge.unlockedDate && (
                      <p className="text-xs text-white/60">
                        Débloqué le {new Date(badge.unlockedDate).toLocaleDateString("fr-FR")}
                      </p>
                    )}
                    {!badge.unlocked && (
                      <Chip size="sm" variant="flat" className="mt-1">
                        Verrouillé
                      </Chip>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Leaderboard */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-foreground" />
                <h2 className="text-xl font-bold text-foreground">Classement Régional</h2>
              </div>
              <Chip color="primary" variant="flat" size="sm">
                Auvergne-Rhône-Alpes
              </Chip>
            </div>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-3">
              {leaderboard.map((entry) => (
                <div
                  key={entry.rank}
                  className={`p-4 rounded-lg border transition-colors ${
                    entry.rank <= 3
                      ? "bg-warning/5 border-warning/20"
                      : "border-default-200 hover:bg-default-50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10">
                      {entry.rank === 1 && <span className="text-2xl">🥇</span>}
                      {entry.rank === 2 && <span className="text-2xl">🥈</span>}
                      {entry.rank === 3 && <span className="text-2xl">🥉</span>}
                      {entry.rank > 3 && (
                        <span className="text-lg font-bold text-default-600">#{entry.rank}</span>
                      )}
                    </div>
                    <Avatar src={entry.avatar} size="sm" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-foreground">{entry.name}</p>
                        {entry.vaccinated && (
                          <Chip color="success" variant="flat" size="sm">
                            Vacciné
                          </Chip>
                        )}
                      </div>
                      <p className="text-sm text-default-600">{entry.city}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{entry.points} pts</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* User position */}
              <div className="p-4 rounded-lg bg-primary/10 border-2 border-primary">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10">
                    <span className="text-lg font-bold text-primary">#{userStats.rank}</span>
                  </div>
                  <Avatar name="Vous" size="sm" color="primary" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">Vous</p>
                      <Chip color="success" variant="flat" size="sm">
                        Vacciné
                      </Chip>
                    </div>
                    <p className="text-sm text-default-600">Lyon</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{userStats.totalPoints} pts</p>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
}
