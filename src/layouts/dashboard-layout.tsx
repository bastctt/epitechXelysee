import { ReactNode } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { LogOut, User, MapPin, Home, Bell, Activity, HouseHeart } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { mockUser } from "@/data/mockData";
import frenchflag from "@/assets/francelogo.png";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="relative flex flex-col h-screen w-full bg-background">
      <Navbar maxWidth="xl" className="border-b border-default-200 bg-background shadow-none gap-2">
        <NavbarBrand className="cursor-pointer flex items-center gap-3" onClick={() => navigate('/dashboard')}>
          <img src={frenchflag} alt="French Rep" className="h-9 w-auto px-2 py-1 border border-default-200" />
          <div className="flex items-baseline gap-1">
            <span className="font-black text-2xl text-foreground">Vacci</span>
            <span className="font-black text-2xl text-primary">+</span>
          </div>
        </NavbarBrand>

        <NavbarContent className="hidden md:flex gap-2" justify="center">
          <NavbarItem isActive={isActive('/dashboard')}>
            <Link
              href="/dashboard"
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                transition-all duration-200 ease-in-out
                ${
                  isActive('/dashboard')
                    ? 'text-primary bg-primary/10 '
                    : 'text-default-600 hover:text-foreground hover:bg-default-100'
                }
              `}
            >
              <Home size={18} />
              <span>Accueil</span>
            </Link>
          </NavbarItem>
          <NavbarItem isActive={isActive('/centers')}>
            <Link
              href="/centers"
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                transition-all duration-200 ease-in-out
                ${
                  isActive('/centers')
                    ? 'text-primary bg-primary/10 '
                    : 'text-default-600 hover:text-foreground hover:bg-default-100'
                }
              `}
            >
              <MapPin size={18} />
              <span>Points de vaccination</span>
            </Link>
          </NavbarItem>
          <NavbarItem isActive={isActive('/grippe')}>
            <Link
              href="/grippe"
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                transition-all duration-200 ease-in-out
                ${
                  isActive('/grippe')
                    ? 'text-primary bg-primary/10 '
                    : 'text-default-600 hover:text-foreground hover:bg-default-100'
                }
              `}
            >
              <Activity size={18} />
              <span>Surveillance Grippe</span>
            </Link>
          </NavbarItem>
        </NavbarContent>

        <NavbarContent as="div" justify="end" className="gap-4">

          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                as="button"
                className="transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
                name={`${mockUser.firstName} ${mockUser.lastName}`}
                size="sm"
                src={mockUser.avatar}
                isBordered
                color="primary"
              />
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem key="profile" className="h-14 gap-2" textValue="user-info">
                <p className="font-semibold">Connecté en tant que</p>
                <p className="font-medium text-primary">{mockUser.email}</p>
              </DropdownItem>

              <DropdownItem key="settings" startContent={<User size={16} />} href="/profile">
                Mon profil
              </DropdownItem>
              <DropdownItem key="famille" startContent={<HouseHeart size={16} />} href="/famille">
                Ma famille
              </DropdownItem>

              <DropdownItem key="alertes" startContent={<Bell size={16} />} href="/alertes">
                Alertes
              </DropdownItem>
              <DropdownItem
                key="logout"
                color="danger"
                startContent={<LogOut size={16} />}
                href="/"
              >
                Déconnexion
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </NavbarContent>
      </Navbar>

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>

      <footer className="w-full py-6 text-center text-xs text-default-500 border-t border-default-200 bg-background">
        <p className="font-medium">
          <span className="font-bold text-primary">Vacci+</span> — Une initiative portée par les étudiants d’Epitech Lyon
        </p>
        <p className="text-default-400 mt-1">BMHAFI © 2025</p>
      </footer>
    </div>
  );
}
