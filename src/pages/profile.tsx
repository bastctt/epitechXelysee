import {
  Download,
  QrCode,
  ShieldCheck,
  FileText,
  Calendar,
  AlertCircle,
  CheckCircle2,
  User as UserIcon,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import DashboardLayout from "../layouts/dashboard-layout";
import {
  Card,
  CardHeader,
  CardBody,
  Avatar,
  Divider,
  Button,
  Chip,
  Progress,
} from "@heroui/react";
import { mockUser, vaccinationRecords, vaccines } from "@/data/mockData";

export default function ProfilePage() {
  const upToDateVaccines = vaccinationRecords.filter((r) => r.isUpToDate);
  const pendingVaccines = vaccinationRecords.filter((r) => !r.isUpToDate);
  const completionRate = Math.round((upToDateVaccines.length / vaccines.length) * 100);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Profile Header */}
        <Card className="border border-default-200 shadow-none">
          <CardBody className="p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <Avatar
                src={mockUser.avatar}
                className="w-24 h-24"
                isBordered
                color="primary"
              />
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-foreground mb-3">
                  {mockUser.firstName} {mockUser.lastName}
                </h1>
                <div className="space-y-2 text-sm text-default-600">
                  <p className="flex items-center gap-2">
                    <Calendar size={16} className="text-default-400" />
                    Né(e) le{" "}
                    {new Date(mockUser.birthDate).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}{" "}
                    • {mockUser.age} ans
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail size={16} className="text-default-400" />
                    {mockUser.email}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-default-400" />
                    {mockUser.address}, {mockUser.postalCode} {mockUser.city}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <div className="bg-default-100 border border-default-200 px-4 py-2 rounded-lg">
                    <p className="text-xs text-default-600 mb-1">N° Sécurité Sociale</p>
                    <p className="font-mono font-semibold text-sm">
                      {mockUser.socialSecurityNumber}
                    </p>
                  </div>
                  {mockUser.hasChildren && (
                    <Chip variant="flat" color="primary">
                      Parent
                    </Chip>
                  )}
                </div>
              </div>

              <div className="text-center bg-default-50 border border-default-200 rounded-lg p-6">
                <div className="mb-3">
                  <div className="text-4xl font-bold text-foreground">{completionRate}%</div>
                  <p className="text-xs text-default-600">Couverture vaccinale</p>
                </div>
                <Progress
                  value={completionRate}
                  color={
                    completionRate >= 75 ? "success" : completionRate >= 50 ? "warning" : "danger"
                  }
                  size="sm"
                  className="max-w-md mb-2"
                />
                <p className="text-xs text-default-500">
                  {upToDateVaccines.length} / {vaccines.length} vaccins
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vaccination Status */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Status */}
            <Card
              className={`border-l-4 ${
                pendingVaccines.length > 0
                  ? "border-warning"
                  : "border-success"
              } border-t border-r border-b border-default-200 shadow-none`}
            >
              <CardBody className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      pendingVaccines.length > 0
                        ? "bg-warning/10"
                        : "bg-success/10"
                    }`}
                  >
                    {pendingVaccines.length > 0 ? (
                      <AlertCircle className="text-warning" size={24} />
                    ) : (
                      <CheckCircle2 className="text-success" size={24} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {pendingVaccines.length > 0 ? "Rappels en attente" : "Vaccination à jour"}
                    </h3>
                    <p className="text-sm text-default-600 mb-4">
                      {pendingVaccines.length > 0
                        ? `Vous avez ${pendingVaccines.length} vaccin(s) qui nécessite(nt) un rappel.`
                        : "Félicitations ! Votre couverture vaccinale est complète."}
                    </p>
                    {pendingVaccines.length > 0 && (
                      <Button color="warning" size="sm" className="shadow-none">
                        Planifier mes rappels
                      </Button>
                    )}
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Vaccination History */}
            <Card className="border border-default-200 shadow-none">
              <CardHeader className="border-b border-default-200 p-5">
                <h3 className="font-bold text-foreground flex items-center gap-2">
                  <ShieldCheck className="text-primary" size={20} />
                  Historique vaccinal
                </h3>
              </CardHeader>
              <CardBody className="p-0">
                {vaccinationRecords.map((record, index) => (
                  <div key={record.id}>
                    <div className="p-5 hover:bg-default-50 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              record.isUpToDate
                                ? "bg-success/10 text-success"
                                : "bg-warning/10 text-warning"
                            }`}
                          >
                            <ShieldCheck size={20} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-bold text-foreground text-sm">
                                {record.vaccineName}
                              </h4>
                              <Chip
                                size="sm"
                                color={record.isUpToDate ? "success" : "warning"}
                                variant="flat"
                              >
                                {record.isUpToDate ? "À jour" : "Rappel nécessaire"}
                              </Chip>
                            </div>
                            <p className="text-xs text-default-500 mb-2">
                              <MapPin size={12} className="inline mr-1" />
                              {record.location}
                            </p>
                            <div className="flex flex-wrap gap-2 text-xs">
                              <span className="bg-default-100 border border-default-200 px-3 py-1 rounded-full text-default-700">
                                {new Date(record.date).toLocaleDateString("fr-FR", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </span>
                              {record.nextDose && (
                                <span
                                  className={`px-3 py-1 rounded-full border ${
                                    record.isUpToDate
                                      ? "bg-success/10 text-success border-success/20"
                                      : "bg-warning/10 text-warning border-warning/20"
                                  }`}
                                >
                                  Rappel:{" "}
                                  {new Date(record.nextDose).toLocaleDateString("fr-FR", {
                                    month: "long",
                                    year: "numeric",
                                  })}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <Button isIconOnly size="sm" variant="light">
                          <Download size={16} />
                        </Button>
                      </div>
                    </div>
                    {index < vaccinationRecords.length - 1 && <Divider />}
                  </div>
                ))}
              </CardBody>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* QR Code */}
            <Card className="border border-default-200 shadow-none">
              <CardBody className="p-6 text-center">
                <div className="w-32 h-32 bg-default-100 border border-default-200 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <QrCode className="text-default-600" size={80} />
                </div>
                <h4 className="font-bold text-foreground mb-2">Pass Santé</h4>
                <p className="text-sm text-default-600 mb-4">
                  Présentez ce QR code lors de vos vaccinations
                </p>
                <Button color="primary" className="w-full shadow-none">
                  Télécharger
                </Button>
              </CardBody>
            </Card>

            {/* Documents */}
            <Card className="border border-default-200 shadow-none">
              <CardHeader className="border-b border-default-200 p-5">
                <h3 className="font-bold text-foreground flex items-center gap-2">
                  <FileText className="text-primary" size={18} />
                  Mes certificats
                </h3>
              </CardHeader>
              <CardBody className="p-0">
                {[
                  {
                    title: "Certificat de Vaccination (Grippe)",
                    date: "15 Oct 2024",
                  },
                  {
                    title: "Attestation de rétablissement",
                    date: "12 Jan 2023",
                  },
                  {
                    title: "Certificat de vaccination grippe",
                    date: "15 Oct 2024",
                  },
                ].map((doc, i) => (
                  <div key={i}>
                    <div className="p-4 hover:bg-default-50 cursor-pointer transition-colors group flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 bg-default-100 border border-default-200 text-default-600 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-colors">
                          <FileText size={16} />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground text-sm">{doc.title}</p>
                          <p className="text-xs text-default-500">{doc.date}</p>
                        </div>
                      </div>
                      <Button isIconOnly size="sm" variant="light">
                        <Download size={16} />
                      </Button>
                    </div>
                    {i < 2 && <Divider />}
                  </div>
                ))}
              </CardBody>
            </Card>

            {/* Quick Actions */}
            <Card className="border border-default-200 shadow-none">
              <CardBody className="p-4 space-y-2">
                <Button
                  variant="flat"
                  className="w-full justify-start"
                  startContent={<UserIcon size={18} />}
                >
                  Modifier mes informations
                </Button>
                <Button
                  variant="flat"
                  className="w-full justify-start"
                  startContent={<Phone size={18} />}
                >
                  Mes coordonnées
                </Button>
                <Button
                  variant="flat"
                  className="w-full justify-start"
                  startContent={<ShieldCheck size={18} />}
                >
                  Historique complet
                </Button>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
