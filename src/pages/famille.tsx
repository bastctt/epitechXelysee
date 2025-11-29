import { useState } from "react";
import DashboardLayout from "../layouts/dashboard-layout";
import { Card, CardBody, CardHeader, Button, Avatar, Chip, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Input, Select, SelectItem, useDisclosure } from "@heroui/react";
import { Users, Plus, Shield, Calendar, AlertCircle, CheckCircle } from "lucide-react";

interface FamilyMember {
  id: string;
  firstName: string;
  lastName: string;
  relationship: string;
  birthDate: string;
  riskLevel: "faible" | "modéré" | "élevé";
  vaccinated: boolean;
  lastVaccineDate?: string;
  nextVaccineDate?: string;
  avatar?: string;
}

const mockFamily: FamilyMember[] = [
  {
    id: "1",
    firstName: "Jean",
    lastName: "Dupont",
    relationship: "Moi-même",
    birthDate: "1980-05-15",
    riskLevel: "modéré",
    vaccinated: true,
    lastVaccineDate: "2024-10-15",
    nextVaccineDate: "2025-10-15",
    avatar: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: "2",
    firstName: "Marie",
    lastName: "Dupont",
    relationship: "Conjoint(e)",
    birthDate: "1982-08-22",
    riskLevel: "faible",
    vaccinated: true,
    lastVaccineDate: "2024-10-20",
    nextVaccineDate: "2025-10-20",
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    id: "3",
    firstName: "Lucas",
    lastName: "Dupont",
    relationship: "Enfant",
    birthDate: "2015-03-10",
    riskLevel: "modéré",
    vaccinated: false,
    avatar: "https://i.pravatar.cc/150?img=8"
  },
  {
    id: "4",
    firstName: "Françoise",
    lastName: "Martin",
    relationship: "Parent",
    birthDate: "1955-11-30",
    riskLevel: "élevé",
    vaccinated: true,
    lastVaccineDate: "2024-09-05",
    nextVaccineDate: "2025-09-05",
    avatar: "https://i.pravatar.cc/150?img=9"
  }
];

export default function FamillePage() {
  const [family, setFamily] = useState<FamilyMember[]>(mockFamily);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [newMember, setNewMember] = useState({
    firstName: "",
    lastName: "",
    relationship: "",
    birthDate: ""
  });

  const getRiskColor = (level: string) => {
    switch (level) {
      case "élevé":
        return "danger";
      case "modéré":
        return "warning";
      case "faible":
        return "success";
      default:
        return "default";
    }
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const getVaccinationStatus = (member: FamilyMember) => {
    if (!member.vaccinated) {
      return {
        label: "Non vacciné",
        color: "danger" as const,
        icon: <AlertCircle className="w-4 h-4" />
      };
    }
    if (member.nextVaccineDate) {
      const daysUntilNext = Math.floor(
        (new Date(member.nextVaccineDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      );
      if (daysUntilNext < 30) {
        return {
          label: "Rappel bientôt",
          color: "warning" as const,
          icon: <Calendar className="w-4 h-4" />
        };
      }
    }
    return {
      label: "À jour",
      color: "success" as const,
      icon: <CheckCircle className="w-4 h-4" />
    };
  };

  const handleAddMember = () => {
    if (!newMember.firstName || !newMember.lastName || !newMember.relationship || !newMember.birthDate) {
      return;
    }

    const age = calculateAge(newMember.birthDate);
    let riskLevel: "faible" | "modéré" | "élevé" = "faible";
    if (age >= 65) riskLevel = "élevé";
    else if (age < 5) riskLevel = "modéré";

    const member: FamilyMember = {
      id: Date.now().toString(),
      ...newMember,
      riskLevel,
      vaccinated: false
    };

    setFamily([...family, member]);
    setNewMember({ firstName: "", lastName: "", relationship: "", birthDate: "" });
    onOpenChange();
  };

  const vaccinatedCount = family.filter(m => m.vaccinated).length;
  const totalMembers = family.length;
  const vaccinationRate = Math.round((vaccinatedCount / totalMembers) * 100);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Ma Famille</h1>
            <p className="text-default-600">
              Gérez les carnets de vaccination de toute votre famille
            </p>
          </div>
          <Button
            color="primary"
            className="shadow-none"
            startContent={<Plus className="w-4 h-4" />}
            onPress={onOpen}
          >
            Ajouter un membre
          </Button>
        </div>

        {/* Family Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-default-600">Membres</p>
                  <p className="text-2xl font-bold text-foreground">{totalMembers}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-success/10 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="text-sm text-default-600">Vaccinés</p>
                  <p className="text-2xl font-bold text-foreground">{vaccinatedCount}/{totalMembers}</p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="border border-default-200 shadow-none">
            <CardBody className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-warning/10 rounded-lg">
                  <Shield className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-default-600">Taux de vaccination</p>
                  <p className="text-2xl font-bold text-foreground">{vaccinationRate}%</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Family Members */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <h2 className="text-xl font-bold text-foreground">Membres de la famille</h2>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-4">
              {family.map((member) => {
                const age = calculateAge(member.birthDate);
                const vaccinationStatus = getVaccinationStatus(member);

                return (
                  <div
                    key={member.id}
                    className="p-4 border border-default-200 rounded-lg hover:bg-default-50 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <Avatar
                        src={member.avatar}
                        name={`${member.firstName} ${member.lastName}`}
                        size="lg"
                        isBordered
                        color="primary"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-foreground text-lg">
                              {member.firstName} {member.lastName}
                            </h3>
                            <p className="text-sm text-default-600">
                              {member.relationship} • {age} ans
                            </p>
                          </div>
                          <Chip
                            color={vaccinationStatus.color}
                            variant="flat"
                            size="sm"
                            startContent={vaccinationStatus.icon}
                          >
                            {vaccinationStatus.label}
                          </Chip>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          <Chip
                            color={getRiskColor(member.riskLevel)}
                            variant="flat"
                            size="sm"
                          >
                            Risque {member.riskLevel}
                          </Chip>
                          {member.lastVaccineDate && (
                            <Chip variant="flat" size="sm" className="border border-default-200">
                              Dernier vaccin : {new Date(member.lastVaccineDate).toLocaleDateString("fr-FR")}
                            </Chip>
                          )}
                          {member.nextVaccineDate && (
                            <Chip variant="flat" size="sm" className="border border-default-200">
                              Prochain rappel : {new Date(member.nextVaccineDate).toLocaleDateString("fr-FR")}
                            </Chip>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="flat" className="border border-default-200">
                            Voir le carnet
                          </Button>
                          {!member.vaccinated && (
                            <Button size="sm" color="primary" className="shadow-none">
                              Prendre RDV vaccination
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardBody>
        </Card>

        {/* Recommendations */}
        <Card className="border border-warning/20 bg-warning/5 shadow-none">
          <CardHeader className="border-b border-warning/20 p-6">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-warning" />
              <h2 className="text-xl font-bold text-foreground">Recommandations</h2>
            </div>
          </CardHeader>
          <CardBody className="p-6">
            <ul className="space-y-3">
              {family.filter(m => !m.vaccinated).length > 0 && (
                <li className="flex items-start gap-2">
                  <span className="text-warning mt-1">•</span>
                  <span className="text-foreground">
                    <strong>{family.filter(m => !m.vaccinated).length} membre(s)</strong> de votre famille n'est pas encore vacciné(e) contre la grippe.
                    Pensez à prendre rendez-vous.
                  </span>
                </li>
              )}
              {family.filter(m => m.riskLevel === "élevé" && !m.vaccinated).length > 0 && (
                <li className="flex items-start gap-2">
                  <span className="text-danger mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Priorité haute :</strong> Les membres à risque élevé doivent se faire vacciner rapidement.
                  </span>
                </li>
              )}
              {family.filter(m => {
                if (!m.nextVaccineDate) return false;
                const daysUntil = Math.floor(
                  (new Date(m.nextVaccineDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                );
                return daysUntil < 30 && daysUntil > 0;
              }).length > 0 && (
                <li className="flex items-start gap-2">
                  <span className="text-warning mt-1">•</span>
                  <span className="text-foreground">
                    Des rappels de vaccination arrivent bientôt pour certains membres de votre famille.
                  </span>
                </li>
              )}
            </ul>
          </CardBody>
        </Card>
      </div>

      {/* Add Member Modal */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="2xl">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="border-b border-default-200">
                <h3 className="text-xl font-bold text-foreground">Ajouter un membre</h3>
              </ModalHeader>
              <ModalBody className="p-6">
                <div className="space-y-4">
                  <Input
                    label="Prénom"
                    placeholder="Entrez le prénom"
                    variant="bordered"
                    value={newMember.firstName}
                    onValueChange={(value) => setNewMember({ ...newMember, firstName: value })}
                    classNames={{
                      inputWrapper: "border border-default-200 shadow-none"
                    }}
                  />
                  <Input
                    label="Nom"
                    placeholder="Entrez le nom"
                    variant="bordered"
                    value={newMember.lastName}
                    onValueChange={(value) => setNewMember({ ...newMember, lastName: value })}
                    classNames={{
                      inputWrapper: "border border-default-200 shadow-none"
                    }}
                  />
                  <Select
                    label="Relation"
                    placeholder="Sélectionnez la relation"
                    variant="bordered"
                    selectedKeys={newMember.relationship ? [newMember.relationship] : []}
                    onChange={(e) => setNewMember({ ...newMember, relationship: e.target.value })}
                    classNames={{
                      trigger: "border border-default-200 shadow-none"
                    }}
                  >
                    <SelectItem key="Conjoint(e)">Conjoint(e)</SelectItem>
                    <SelectItem key="Enfant">Enfant</SelectItem>
                    <SelectItem key="Parent">Parent</SelectItem>
                    <SelectItem key="Grand-parent">Grand-parent</SelectItem>
                    <SelectItem key="Frère/Sœur">Frère/Sœur</SelectItem>
                    <SelectItem key="Autre">Autre</SelectItem>
                  </Select>
                  <Input
                    type="date"
                    label="Date de naissance"
                    variant="bordered"
                    value={newMember.birthDate}
                    onValueChange={(value) => setNewMember({ ...newMember, birthDate: value })}
                    classNames={{
                      inputWrapper: "border border-default-200 shadow-none"
                    }}
                  />
                </div>
              </ModalBody>
              <ModalFooter className="border-t border-default-200">
                <Button variant="light" onPress={onClose}>
                  Annuler
                </Button>
                <Button color="primary" className="shadow-none" onPress={handleAddMember}>
                  Ajouter
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </DashboardLayout>
  );
}
