import { useState } from "react";
import DashboardLayout from "../layouts/dashboard-layout";
import { Card, CardBody, CardHeader, Switch, Button, Chip } from "@heroui/react";
import { Bell, MapPin, AlertTriangle, CheckCircle, Settings } from "lucide-react";
import { mockUser } from "@/data/mockData";

interface Alert {
  id: string;
  type: "warning" | "info" | "success";
  title: string;
  message: string;
  region: string;
  date: string;
  level: "faible" | "modéré" | "élevé" | "très élevé";
}

const mockAlerts: Alert[] = [
  {
    id: "1",
    type: "warning",
    title: "Activité grippale en hausse",
    message: "L'activité grippale augmente dans votre région. Pensez à vous faire vacciner si ce n'est pas déjà fait.",
    region: "Auvergne-Rhône-Alpes",
    date: "Il y a 2 heures",
    level: "élevé"
  },
  {
    id: "2",
    type: "info",
    title: "Campagne de vaccination prolongée",
    message: "La campagne de vaccination contre la grippe est prolongée jusqu'au 28 février 2025.",
    region: "National",
    date: "Il y a 1 jour",
    level: "modéré"
  },
  {
    id: "3",
    type: "success",
    title: "Vaccins disponibles près de chez vous",
    message: "3 nouvelles pharmacies proposent le vaccin antigrippal à moins de 2km de votre domicile.",
    region: "Lyon 3ème",
    date: "Il y a 3 jours",
    level: "faible"
  }
];

export default function AlertesPage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [geoAlertsEnabled, setGeoAlertsEnabled] = useState(true);
  const [vaccinationReminders, setVaccinationReminders] = useState(true);
  const [epidemicAlerts, setEpidemicAlerts] = useState(true);

  const getLevelColor = (level: string) => {
    switch (level) {
      case "très élevé":
        return "danger";
      case "élevé":
        return "warning";
      case "modéré":
        return "primary";
      case "faible":
        return "success";
      default:
        return "default";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case "success":
        return <CheckCircle className="w-5 h-5 text-success" />;
      default:
        return <Bell className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Mes Alertes</h1>
          <p className="text-default-600">
            Restez informé de l'activité grippale dans votre région
          </p>
        </div>

        {/* User Location Info */}
        <Card className="border border-primary/20 bg-primary/5 shadow-none">
          <CardBody className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Votre localisation</p>
                  <p className="text-sm text-default-600">
                    {mockUser.city}, {mockUser.postalCode} - Auvergne-Rhône-Alpes
                  </p>
                </div>
              </div>
              <Chip color={getLevelColor("élevé")} variant="flat" size="sm">
                Niveau: Élevé
              </Chip>
            </div>
          </CardBody>
        </Card>

        {/* Notification Settings */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-foreground" />
              <h2 className="text-xl font-bold text-foreground">Paramètres des alertes</h2>
            </div>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-default-200">
                <div>
                  <p className="font-medium text-foreground">Notifications push</p>
                  <p className="text-sm text-default-600">
                    Recevoir des notifications en temps réel
                  </p>
                </div>
                <Switch
                  isSelected={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  color="primary"
                />
              </div>

              <div className="flex items-center justify-between py-3 border-b border-default-200">
                <div>
                  <p className="font-medium text-foreground">Alertes géolocalisées</p>
                  <p className="text-sm text-default-600">
                    Alertes basées sur votre localisation actuelle
                  </p>
                </div>
                <Switch
                  isSelected={geoAlertsEnabled}
                  onValueChange={setGeoAlertsEnabled}
                  color="primary"
                />
              </div>

              <div className="flex items-center justify-between py-3 border-b border-default-200">
                <div>
                  <p className="font-medium text-foreground">Rappels de vaccination</p>
                  <p className="text-sm text-default-600">
                    Être notifié des périodes de vaccination recommandées
                  </p>
                </div>
                <Switch
                  isSelected={vaccinationReminders}
                  onValueChange={setVaccinationReminders}
                  color="primary"
                />
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-foreground">Alertes épidémiques</p>
                  <p className="text-sm text-default-600">
                    Être averti en cas de forte augmentation de cas
                  </p>
                </div>
                <Switch
                  isSelected={epidemicAlerts}
                  onValueChange={setEpidemicAlerts}
                  color="primary"
                />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Alerts List */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <h2 className="text-xl font-bold text-foreground">Alertes récentes</h2>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-4">
              {mockAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-4 border border-default-200 rounded-lg hover:bg-default-50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">{getAlertIcon(alert.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-foreground">{alert.title}</h3>
                        <Chip color={getLevelColor(alert.level)} variant="flat" size="sm">
                          {alert.level}
                        </Chip>
                      </div>
                      <p className="text-sm text-default-600 mb-3">{alert.message}</p>
                      <div className="flex items-center gap-4 text-xs text-default-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {alert.region}
                        </span>
                        <span>{alert.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Risk Level Info */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <h2 className="text-xl font-bold text-foreground">Comprendre les niveaux d'alerte</h2>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Chip color="success" variant="flat" size="sm">Faible</Chip>
                <p className="text-sm text-default-600">
                  Circulation virale limitée, pas d'action particulière requise
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Chip color="primary" variant="flat" size="sm">Modéré</Chip>
                <p className="text-sm text-default-600">
                  Début de circulation, vaccination recommandée pour les personnes à risque
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Chip color="warning" variant="flat" size="sm">Élevé</Chip>
                <p className="text-sm text-default-600">
                  Forte circulation virale, vaccination fortement recommandée
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Chip color="danger" variant="flat" size="sm">Très élevé</Chip>
                <p className="text-sm text-default-600">
                  Épidémie en cours, appliquer strictement les gestes barrières
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
}
