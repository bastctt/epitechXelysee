import { User as UserIcon, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button, Card, CardBody, Input } from "@heroui/react";
import franceoLogo from "@/assets/FranceConnect.svg";
import ameliLogo from "@/assets/Assurance Maladie.svg";

const FranceConnectButton = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className="flex h-14 w-full items-center gap-3 bg-background hover:bg-default-100 transition-colors rounded-lg border border-default-200 px-4 cursor-pointer"
  >
    <img src={franceoLogo} alt="FranceConnect" className="h-10 w-auto" />
    <span className="font-medium text-sm text-foreground">S'identifier avec FranceConnect</span>
  </button>
);

const AmeliButton = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className="flex h-14 w-full items-center gap-3 bg-background hover:bg-default-100 transition-colors rounded-lg border border-default-200 px-4 cursor-pointer"
  >
    <img src={ameliLogo} alt="Ameli" className="h-10 w-auto" />
    <span className="font-medium text-sm text-foreground">S'identifier avec Ameli</span>
  </button>
);

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    setTimeout(() => {
      navigate('/dashboard');
    }, 300);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-baseline gap-1 justify-center mb-3">
            <span className="font-black text-5xl text-foreground">Vacci</span>
            <span className="font-black text-5xl text-primary">+</span>
          </div>
          <p className="text-default-600 text-sm">
            Connectez-vous pour accéder à votre espace personnel
          </p>
        </div>

        <Card className="border border-default-200 shadow-none">
          <CardBody className="p-8 flex flex-col gap-6">
            <div className="space-y-3">
              <FranceConnectButton onClick={handleLogin} />
              <AmeliButton onClick={handleLogin} />
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-default-200"></div>
              <span className="flex-shrink-0 mx-4 text-default-400 text-xs uppercase font-medium">
                Ou se connecter avec
              </span>
              <div className="flex-grow border-t border-default-200"></div>
            </div>

            <div className="space-y-4">
              <Input
                type="email"
                label="Email ou Numéro de Sécurité Sociale"
                placeholder="exemple@email.fr"
                startContent={<UserIcon className="w-4 h-4 text-default-400" />}
                variant="bordered"
                classNames={{
                  inputWrapper: "border border-default-200 shadow-none"
                }}
              />
              <Input
                type="password"
                label="Mot de passe"
                placeholder="••••••••••••"
                startContent={<Lock className="w-4 h-4 text-default-400" />}
                variant="bordered"
                classNames={{
                  inputWrapper: "border border-default-200 shadow-none"
                }}
              />
            </div>

            <Button
              color="primary"
              className="w-full font-semibold shadow-none"
              size="lg"
              onPress={handleLogin}
            >
              Se connecter
            </Button>

            <div className="flex justify-between text-xs text-primary font-medium">
              <span className="cursor-pointer hover:underline">Mot de passe oublié ?</span>
              <span className="cursor-pointer hover:underline">Créer un compte</span>
            </div>
          </CardBody>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-xs text-default-500 mb-4">
            En vous connectant, vous acceptez nos conditions d'utilisation et notre
            politique de confidentialité.
          </p>
          <div className="flex items-center justify-center gap-4 text-xs text-default-400">
            <span className="cursor-pointer hover:text-primary transition-colors">
              Mentions légales
            </span>
            <span>•</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Aide</span>
            <span>•</span>
            <span className="cursor-pointer hover:text-primary transition-colors">
              Contact
            </span>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-default-400">
          <p className="font-medium">République Française © 2025</p>
          <p className="mt-1">Ministère de la Santé et de la Prévention</p>
        </div>
      </div>
    </div>
  );
}
