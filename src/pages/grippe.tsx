import DashboardLayout from "../layouts/dashboard-layout";
import { Card, CardBody, CardHeader } from "@heroui/react";
import { TrendingUp, Users, AlertTriangle, Activity, ExternalLink } from "lucide-react";

export default function GrippePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Surveillance de la Grippe en France
          </h1>
          <p className="text-default-600">
            Données épidémiologiques et prévisions en temps réel
          </p>
        </div>

        {/* Info Banner */}
        <Card className="border border-primary/20 bg-primary/5 shadow-none">
          <CardBody className="p-6">
            <div className="flex items-start gap-3">
              <Activity className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-foreground font-medium mb-2">
                  Prévisions alimentées par Intelligence Artificielle
                </p>
                <p className="text-sm text-default-600">
                  Cette page est destinée à accueillir des graphiques de prévisions en temps
                  réel de la grippe, générés par notre modèle développé en interne. Les données
                  proviennent de{" "}
                  <a
                    href="https://www.data.gouv.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    data.gouv.fr
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-default-600">Cas annuels</p>
                  <p className="text-2xl font-bold text-foreground">2-6 millions</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-danger/10 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-danger" />
                </div>
                <div>
                  <p className="text-sm text-default-600">Décès annuels</p>
                  <p className="text-2xl font-bold text-foreground">10 000</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-warning/10 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-default-600">Hospitalisations</p>
                  <p className="text-2xl font-bold text-foreground">~50 000</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* What is Flu */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <h2 className="text-xl font-bold text-foreground">Qu'est-ce que la grippe ?</h2>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-4 text-default-600">
              <p>
                La grippe est une infection respiratoire aiguë très contagieuse causée par les
                virus influenza. Elle se caractérise par une apparition brutale de fièvre élevée,
                de douleurs musculaires, de maux de tête, d'une sensation de malaise général,
                d'une toux sèche, d'une gorge irritée et d'une rhinite.
              </p>
              <p>
                La maladie peut toucher toute personne, quel que soit son âge, mais certaines
                populations sont plus à risque de complications graves : les personnes âgées de
                65 ans et plus, les femmes enceintes, les jeunes enfants et les personnes
                atteintes de certaines maladies chroniques.
              </p>
            </div>
          </CardBody>
        </Card>

        {/* Impact */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <h2 className="text-xl font-bold text-foreground">
              Impact de la grippe en France
            </h2>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Données épidémiologiques</h3>
                <ul className="space-y-2 text-default-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>2 à 6 millions</strong> de personnes touchées chaque année en France
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Environ <strong>10 000 décès</strong> par an, principalement chez les
                      personnes âgées et fragiles
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Près de <strong>50 000 hospitalisations</strong> durant les épidémies
                      saisonnières
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Les épidémies surviennent généralement entre <strong>novembre et mars</strong>,
                      avec un pic en janvier-février
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Symptômes et complications</h3>
                <ul className="space-y-2 text-default-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Fièvre élevée (39-40°C), frissons</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Fatigue intense, douleurs musculaires et articulaires</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Maux de tête, toux sèche</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Complications possibles : pneumonie, bronchite, sinusite, otite,
                      décompensation de maladies chroniques
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Prévention</h3>
                <ul className="space-y-2 text-default-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      La <strong>vaccination annuelle</strong> reste le moyen le plus efficace de
                      prévention
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Gestes barrières : lavage des mains, port du masque en cas de symptômes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Éviter les contacts proches avec les personnes malades</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Map Placeholder */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <h2 className="text-xl font-bold text-foreground">
              Carte épidémiologique de la France
            </h2>
          </CardHeader>
          <CardBody className="p-6">
            <div className="w-full h-96 bg-default-100 rounded-lg border border-default-200 flex items-center justify-center">
              <div className="text-center">
                <Activity className="w-16 h-16 text-default-400 mx-auto mb-4" />
                <p className="text-default-600 font-medium">
                  Carte interactive des régions touchées
                </p>
                <p className="text-sm text-default-500 mt-2">
                  Visualisation en temps réel de l'activité grippale par région
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Graphs Placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border border-default-200 shadow-none">
            <CardHeader className="border-b border-default-200 p-6">
              <h3 className="text-lg font-bold text-foreground">
                Évolution temporelle des cas
              </h3>
            </CardHeader>
            <CardBody className="p-6">
              <div className="w-full h-64 bg-default-100 rounded-lg border border-default-200 flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="w-12 h-12 text-default-400 mx-auto mb-3" />
                  <p className="text-sm text-default-600">
                    Graphique des tendances hebdomadaires
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardHeader className="border-b border-default-200 p-6">
              <h3 className="text-lg font-bold text-foreground">
                Prévisions IA - 4 semaines
              </h3>
            </CardHeader>
            <CardBody className="p-6">
              <div className="w-full h-64 bg-default-100 rounded-lg border border-default-200 flex items-center justify-center">
                <div className="text-center">
                  <Activity className="w-12 h-12 text-default-400 mx-auto mb-3" />
                  <p className="text-sm text-default-600">
                    Prédictions basées sur le modèle interne
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Data Source */}
        <Card className="border border-default-200 shadow-none">
          <CardBody className="p-6">
            <div className="flex items-start gap-3">
              <ExternalLink className="w-5 h-5 text-default-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">Source des données</p>
                <p className="text-sm text-default-600">
                  Les données épidémiologiques proviennent de la plateforme ouverte des données
                  publiques françaises{" "}
                  <a
                    href="https://www.data.gouv.fr/fr/datasets/bulletin-epidemiologique-grippe/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    data.gouv.fr
                  </a>
                  , mise à jour quotidiennement par Santé publique France.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
}
