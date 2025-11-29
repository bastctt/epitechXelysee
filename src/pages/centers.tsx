import { useState, useMemo } from "react";
import DashboardLayout from "../layouts/dashboard-layout";
import { Search, MapPin, Navigation, Clock, Phone, Syringe, Filter, Package, CheckCircle } from "lucide-react";
import { Input, Button, Card, CardBody, CardHeader, Chip, Select, SelectItem } from "@heroui/react";
import { vaccinationCenters } from "@/data/mockData";

export default function CentersPage() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedStock, setSelectedStock] = useState<string>("all");

  const filteredCenters = useMemo(() => {
    return vaccinationCenters.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.address.toLowerCase().includes(search.toLowerCase()) ||
        c.city.toLowerCase().includes(search.toLowerCase());

      const matchesType = selectedType === "all" || c.type === selectedType;
      const matchesStock = selectedStock === "all" || c.stock === selectedStock;

      return matchesSearch && matchesType && matchesStock;
    });
  }, [search, selectedType, selectedStock]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Points de vaccination</h1>
          <p className="text-default-600">
            Trouvez un centre ou une pharmacie près de chez vous et prenez rendez-vous
          </p>
        </div>

        {/* Info Banner */}
        <Card className="border border-primary/20 bg-primary/5 shadow-none">
          <CardBody className="p-6">
            <div className="flex items-start gap-3">
              <Package className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground mb-2">
                  Vaccination en centre ou pharmacie
                </p>
                <p className="text-sm text-default-600">
                  Prenez rendez-vous en ligne pour vous faire vacciner. Le vaccin antigrippal coûte 6,20€ en pharmacie
                  et est gratuit pour les personnes à risque (remboursement par l'Assurance Maladie).
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Search & Filters */}
        <Card className="border border-default-200 shadow-none">
          <CardBody className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-6">
                <Input
                  startContent={<Search className="w-5 h-5 text-default-400" />}
                  placeholder="Rechercher par nom, adresse ou ville..."
                  value={search}
                  onValueChange={setSearch}
                  size="lg"
                  variant="bordered"
                  classNames={{
                    inputWrapper: "border border-default-200 shadow-none",
                  }}
                />
              </div>

              <div className="md:col-span-3">
                <Select
                  placeholder="Type de centre"
                  size="lg"
                  variant="bordered"
                  startContent={<Filter className="w-4 h-4 text-default-400" />}
                  selectedKeys={[selectedType]}
                  onChange={(e) => setSelectedType(e.target.value)}
                  classNames={{
                    trigger: "border border-default-200 shadow-none",
                  }}
                >
                  <SelectItem key="all">
                    Tous les types
                  </SelectItem>
                  <SelectItem key="Pharmacie">
                    Pharmacies
                  </SelectItem>
                  <SelectItem key="Public">
                    Centres publics
                  </SelectItem>
                  <SelectItem key="Hôpital">
                    Hôpitaux
                  </SelectItem>
                  <SelectItem key="Privé">
                    Cabinets privés
                  </SelectItem>
                  <SelectItem key="Centre Éphémère">
                    Centres éphémères
                  </SelectItem>
                </Select>
              </div>

              <div className="md:col-span-3">
                <Button
                  color="primary"
                  size="lg"
                  className="w-full shadow-none"
                  startContent={<Navigation size={20} />}
                >
                  Géolocaliser
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={() => setSelectedStock("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border cursor-pointer ${
                  selectedStock === "all"
                    ? "bg-primary text-white border-primary"
                    : "bg-background text-foreground border-default-200 hover:border-primary"
                }`}
              >
                Tous les stocks
              </button>
              <button
                onClick={() => setSelectedStock("Disponible")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border cursor-pointer ${
                  selectedStock === "Disponible"
                    ? "bg-success text-white border-success"
                    : "bg-background text-foreground border-default-200 hover:border-success"
                }`}
              >
                Disponible
              </button>
              <button
                onClick={() => setSelectedStock("Limité")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border cursor-pointer ${
                  selectedStock === "Limité"
                    ? "bg-warning text-white border-warning"
                    : "bg-background text-foreground border-default-200 hover:border-warning"
                }`}
              >
                Stock limité
              </button>
            </div>
          </CardBody>
        </Card>

        {/* Results Count */}
        <div>
          <p className="text-sm text-default-600">
            <span className="font-bold text-primary">{filteredCenters.length}</span>{" "}
            {filteredCenters.length > 1 ? "points de vaccination trouvés" : "point de vaccination trouvé"}
          </p>
        </div>

        {/* Centers List */}
        <div className="space-y-4">
          {filteredCenters.map((center) => (
            <Card
              key={center.id}
              className="border border-default-200 hover:border-primary transition-colors shadow-none cursor-pointer"
            >
              <CardBody className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Left Section - Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-lg font-bold text-foreground">{center.name}</h3>
                          <Chip
                            size="sm"
                            variant="flat"
                            color={
                              center.stock === "Disponible"
                                ? "success"
                                : center.stock === "Limité"
                                ? "warning"
                                : "danger"
                            }
                          >
                            {center.stock}
                          </Chip>
                          {center.hasAppointment && (
                            <Chip size="sm" variant="flat" color="primary">
                              RDV en ligne
                            </Chip>
                          )}
                        </div>

                        <div className="space-y-2 mb-4 text-sm text-default-600">
                          <p className="flex items-center gap-2">
                            <MapPin size={16} className="text-default-400 flex-shrink-0" />
                            <span>
                              {center.address}, {center.postalCode} {center.city}
                            </span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Phone size={16} className="text-default-400 flex-shrink-0" />
                            <span>{center.phone}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Clock size={16} className="text-default-400 flex-shrink-0" />
                            <span>{center.openingHours}</span>
                          </p>
                          {center.nextAvailability && (
                            <p className="flex items-center gap-2">
                              <Package size={16} className="text-warning flex-shrink-0" />
                              <span className="text-warning">{center.nextAvailability}</span>
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <div className="bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-lg flex items-center gap-2">
                            <Syringe size={14} className="text-primary" />
                            <span className="text-xs font-medium text-primary">
                              {center.vaccines.join(", ")}
                            </span>
                          </div>

                          <div className="bg-default-100 border border-default-200 px-3 py-1.5 rounded-lg">
                            <span className="text-xs font-medium text-default-700">
                              {center.type}
                            </span>
                          </div>

                          <div
                            className={`px-3 py-1.5 rounded-lg border ${
                              center.wait.includes("min") || center.wait === "Sur RDV"
                                ? "bg-success/10 border-success/20"
                                : "bg-warning/10 border-warning/20"
                            }`}
                          >
                            <span
                              className={`text-xs font-medium ${
                                center.wait.includes("min") || center.wait === "Sur RDV"
                                  ? "text-success"
                                  : "text-warning"
                              }`}
                            >
                              Attente: {center.wait}
                            </span>
                          </div>

                          {center.vaccinePrice && (
                            <div className="bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-lg">
                              <span className="text-sm font-medium text-primary">
                                {center.vaccinePrice}€
                              </span>
                            </div>
                          )}

                          {center.vaccinePrice && (
                            <div className="bg-success/10 border border-success/20 px-3 py-1.5 rounded-lg flex items-center gap-2">
                              <CheckCircle size={14} className="text-success" />
                              <span className="text-xs font-medium text-success">
                                Gratuit pour personnes à risque
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="hidden lg:block text-right">
                        <span className="text-2xl font-bold text-primary">
                          {center.distance}
                        </span>
                        <p className="text-xs text-default-500 mt-1">de vous</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Section - Actions */}
                  <div className="flex flex-col gap-3 lg:w-48 lg:border-l lg:pl-6 lg:border-default-200">
                    <Button
                      color="primary"
                      size="lg"
                      className="w-full shadow-none"
                      isDisabled={center.stock === "Rupture"}
                      onPress={() => window.open(
                        center.type === 'Pharmacie'
                          ? 'https://www.doctolib.fr/pharmacie/recherche?ref_visit_motive_ids[]=7978'
                          : 'https://www.doctolib.fr/vaccination/recherche?ref_visit_motive_ids[]=7978',
                        '_blank'
                      )}
                    >
                      {center.stock === "Rupture" ? "Indisponible" : "Prendre RDV"}
                    </Button>

                    <Button
                      variant="bordered"
                      size="lg"
                      className="w-full border border-default-200 shadow-none"
                      startContent={<Navigation size={18} />}
                    >
                      Itinéraire
                    </Button>

                    <Button
                      variant="light"
                      size="lg"
                      className="w-full text-primary"
                      startContent={<Phone size={18} />}
                    >
                      Appeler
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {filteredCenters.length === 0 && (
          <Card className="border-2 border-dashed border-default-300 shadow-none">
            <CardBody className="p-12 text-center">
              <MapPin className="w-16 h-16 text-default-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Aucun point de vaccination trouvé</h3>
              <p className="text-default-500">
                Essayez de modifier vos critères de recherche ou filtres
              </p>
            </CardBody>
          </Card>
        )}

        {/* Info Card */}
        <Card className="border border-default-200 shadow-none">
          <CardHeader className="border-b border-default-200 p-6">
            <h2 className="text-xl font-bold text-foreground">Comment ça marche ?</h2>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Choisissez votre point de vaccination</h3>
                  <p className="text-sm text-default-600">
                    Sélectionnez un centre de vaccination ou une pharmacie proche de chez vous
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Prenez rendez-vous</h3>
                  <p className="text-sm text-default-600">
                    Réservez votre créneau de vaccination en ligne via Doctolib (disponible dans certains centres et pharmacies)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Faites-vous vacciner</h3>
                  <p className="text-sm text-default-600">
                    Présentez-vous à l'heure de votre RDV avec votre carte Vitale. Le professionnel de santé vous vaccine directement sur place.
                  </p>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
}
