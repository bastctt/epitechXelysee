import DashboardLayout from "@/layouts/dashboard-layout";
import {
  ShieldCheck,
  AlertCircle,
  Calendar,
  TrendingUp,
  MapPin,
  ArrowRight,
  Clock,
  ChevronRight,
  MessageSquare,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardBody, CardHeader, Chip, Progress, Button } from "@heroui/react";
import {
  mockUser,
  getRecommendations,
  vaccinationRecords,
  nationalStats,
  regionalData,
} from "@/data/mockData";

export default function DashboardPage() {
  const navigate = useNavigate();
  const recommendations = getRecommendations(mockUser);
  const upToDateVaccines = vaccinationRecords.filter((r) => r.isUpToDate);
  const pendingVaccines = vaccinationRecords.filter((r) => !r.isUpToDate);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-1">
              Bonjour {mockUser.firstName}
            </h1>
            <p className="text-default-600 text-sm">
              {mockUser.city} • {mockUser.age} ans
              {mockUser.hasChildren && " • Parent"}
            </p>
          </div>
          <Button
            color="primary"
            className="shadow-none"
            endContent={<ArrowRight size={18} />}
            onPress={() => window.open('https://www.doctolib.fr/vaccination/recherche?ref_visit_motive_ids[]=7978', '_blank')}
          >
            Prendre RDV
          </Button>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <ShieldCheck className="text-success" size={20} />
                </div>
                <div>
                  <p className="text-xs text-default-600">Vaccins à jour</p>
                  <p className="text-2xl font-bold text-foreground">{upToDateVaccines.length}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                  <AlertCircle className="text-warning" size={20} />
                </div>
                <div>
                  <p className="text-xs text-default-600">Rappels en attente</p>
                  <p className="text-2xl font-bold text-foreground">{pendingVaccines.length}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="text-primary" size={20} />
                </div>
                <div>
                  <p className="text-xs text-default-600">Centres à proximité</p>
                  <p className="text-2xl font-bold text-foreground">6</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Quick Access */}
        <div>
          <h2 className="text-xl font-bold text-foreground mb-4">Accès rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card
              className="border border-default-200 shadow-none hover:border-primary transition-colors cursor-pointer"
              isPressable
              onPress={() => navigate("/chatbot")}
            >
              <CardBody className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Assistant Santé IA</h3>
                    <p className="text-sm text-default-600">Évaluez vos symptômes</p>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card
              className="border border-default-200 shadow-none hover:border-primary transition-colors cursor-pointer"
              isPressable
              onPress={() => navigate("/famille")}
            >
              <CardBody className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-success/10 rounded-lg">
                    <Users className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Ma Famille</h3>
                    <p className="text-sm text-default-600">Gérer les carnets</p>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card
              className="border border-default-200 shadow-none hover:border-primary transition-colors cursor-pointer"
              isPressable
              onPress={() => navigate("/centers")}
            >
              <CardBody className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-warning/10 rounded-lg">
                    <MapPin className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Points de vaccination</h3>
                    <p className="text-sm text-default-600">Centres et pharmacies</p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Calendar size={20} className="text-primary" />
              Recommandations pour vous
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {recommendations.map((rec) => (
                <Card
                  key={rec.id}
                  className={`border-l-4 ${
                    rec.urgency === "urgent"
                      ? "border-danger"
                      : rec.urgency === "recommended"
                      ? "border-warning"
                      : "border-primary"
                  } border-t border-r border-b border-default-200 shadow-none`}
                >
                  <CardBody className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-bold text-foreground">{rec.vaccine.name}</h3>
                          <Chip
                            size="sm"
                            color={
                              rec.urgency === "urgent"
                                ? "danger"
                                : rec.urgency === "recommended"
                                ? "warning"
                                : "primary"
                            }
                            variant="flat"
                          >
                            {rec.urgency === "urgent"
                              ? "Urgent"
                              : rec.urgency === "recommended"
                              ? "Recommandé"
                              : "Optionnel"}
                          </Chip>
                        </div>
                        <p className="text-sm text-default-600 mb-3">{rec.reason}</p>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <span className="px-3 py-1 rounded-full bg-default-100 text-default-700 border border-default-200">
                            {rec.vaccine.frequency}
                          </span>
                          {rec.dueDate && (
                            <span className="px-3 py-1 rounded-full bg-default-100 text-default-700 border border-default-200 flex items-center gap-1">
                              <Clock size={12} />
                              {new Date(rec.dueDate).toLocaleDateString("fr-FR")}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button
                      color="primary"
                      size="sm"
                      className="w-full shadow-none"
                      endContent={<ChevronRight size={16} />}
                      onPress={() => navigate("/centers")}
                    >
                      Trouver un point de vaccination
                    </Button>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* National Stats */}
          <Card className="lg:col-span-2 border border-default-200 shadow-none">
            <CardHeader className="border-b border-default-200 p-5">
              <div className="flex items-center justify-between w-full">
                <h3 className="font-bold text-foreground flex items-center gap-2">
                  <TrendingUp className="text-primary" size={20} />
                  Situation nationale
                </h3>
                <span className="text-xs text-default-500">Mis à jour aujourd'hui</span>
              </div>
            </CardHeader>
            <CardBody className="p-5">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg border border-danger-200 bg-danger-50">
                  <p className="text-xs font-semibold text-danger mb-1 uppercase">
                    Taux d'incidence
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-danger">
                      {nationalStats.incidenceRate}
                    </span>
                    <span className="text-sm text-danger-600">/ 100k hab.</span>
                  </div>
                  <Chip size="sm" color="danger" variant="flat" className="mt-2">
                    {nationalStats.incidenceTrend}
                  </Chip>
                </div>

                <div className="p-4 rounded-lg border border-success-200 bg-success-50">
                  <p className="text-xs font-semibold text-success mb-1 uppercase">
                    Vaccination 65+
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-success">
                      {nationalStats.vaccinationRate}%
                    </span>
                  </div>
                  <Chip size="sm" color="success" variant="flat" className="mt-2">
                    {nationalStats.vaccinationTrend}
                  </Chip>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                  <MapPin size={16} className="text-primary" />
                  Intensité par région
                </h4>
                <div className="space-y-3">
                  {regionalData.slice(0, 5).map((region) => (
                    <div key={region.name} className="flex items-center gap-3">
                      <div className="w-32 text-sm font-medium text-foreground truncate">
                        {region.name}
                      </div>
                      <Progress
                        value={region.incidence}
                        color={region.color}
                        className="flex-grow"
                        size="sm"
                      />
                      <div className="text-xs font-semibold text-default-600 w-24 text-right">
                        {region.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Quick Actions */}
          <Card className="border border-default-200 shadow-none">
            <CardHeader className="border-b border-default-200 p-5">
              <h3 className="font-bold text-foreground">Actions rapides</h3>
            </CardHeader>
            <CardBody className="p-4 space-y-2">
              <button
                onClick={() => navigate("/profile")}
                className="w-full border border-default-200 hover:border-primary hover:bg-default-50 rounded-lg p-4 flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-default-100 rounded-lg flex items-center justify-center">
                    <ShieldCheck className="text-default-600" size={18} />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground text-sm">
                      Carnet de vaccination
                    </p>
                    <p className="text-xs text-default-500">
                      {upToDateVaccines.length} vaccins à jour
                    </p>
                  </div>
                </div>
                <ChevronRight
                  size={18}
                  className="text-default-400 group-hover:text-primary transition-colors"
                />
              </button>

              <button
                onClick={() => navigate("/centers")}
                className="w-full border border-default-200 hover:border-primary hover:bg-default-50 rounded-lg p-4 flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-default-100 rounded-lg flex items-center justify-center">
                    <MapPin className="text-default-600" size={18} />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground text-sm">
                      Points de vaccination
                    </p>
                    <p className="text-xs text-default-500">Près de chez vous</p>
                  </div>
                </div>
                <ChevronRight
                  size={18}
                  className="text-default-400 group-hover:text-primary transition-colors"
                />
              </button>
            </CardBody>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-5">
            <h3 className="font-bold text-foreground flex items-center gap-2">
              <Clock className="text-primary" size={20} />
              Historique récent
            </h3>
          </CardHeader>
          <CardBody className="p-0">
            {vaccinationRecords.slice(0, 3).map((record, index) => (
              <div
                key={record.id}
                className={`p-5 hover:bg-default-50 transition-colors flex items-center justify-between cursor-pointer ${
                  index !== 2 ? "border-b border-default-200" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      record.isUpToDate
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{record.vaccineName}</p>
                    <p className="text-xs text-default-500">{record.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {new Date(record.date).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  {record.nextDose && (
                    <p className="text-xs text-default-500">
                      Rappel:{" "}
                      {new Date(record.nextDose).toLocaleDateString("fr-FR", {
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
}
