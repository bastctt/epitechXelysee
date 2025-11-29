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
  Badge,
} from "@heroui/react";
import { LogOut, User, MapPin, Home, Bell, Activity } from "lucide-react";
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

        <NavbarContent className="hidden md:flex gap-8" justify="center">
          <NavbarItem isActive={isActive('/dashboard')}>
            <Link
              href="/dashboard"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isActive('/dashboard')
                  ? 'text-primary'
                  : 'text-default-600 hover:text-foreground'
              }`}
            >
              <Home size={18} />
              <span>Accueil</span>
            </Link>
          </NavbarItem>
          <NavbarItem isActive={isActive('/centers')}>
            <Link
              href="/centers"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isActive('/centers')
                  ? 'text-primary'
                  : 'text-default-600 hover:text-foreground'
              }`}
            >
              <MapPin size={18} />
              <span>Points de vaccination</span>
            </Link>
          </NavbarItem>
          <NavbarItem isActive={isActive('/grippe')}>
            <Link
              href="/grippe"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isActive('/grippe')
                  ? 'text-primary'
                  : 'text-default-600 hover:text-foreground'
              }`}
            >
              <Activity size={18} />
              <span>Surveillance Grippe</span>
            </Link>
          </NavbarItem>
          <NavbarItem isActive={isActive('/profile')}>
            <Link
              href="/profile"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isActive('/profile')
                  ? 'text-primary'
                  : 'text-default-600 hover:text-foreground'
              }`}
            >
              <User size={18} />
              <span>Mon profil</span>
            </Link>
          </NavbarItem>
        </NavbarContent>

        <NavbarContent as="div" justify="end" className="gap-4">
          <Badge content="2" color="danger" size="sm" placement="top-right" shape="circle">
            <button
              onClick={() => navigate('/alertes')}
              className="p-2 hover:bg-default-100 rounded-full transition-colors cursor-pointer"
            >
              <Bell size={20} className="text-default-600" />
            </button>
          </Badge>

          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                as="button"
                className="transition-transform cursor-pointer"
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
              <DropdownItem key="dashboard" startContent={<Home size={16} />} href="/dashboard">
                Tableau de bord
              </DropdownItem>
              <DropdownItem key="centers" startContent={<MapPin size={16} />} href="/centers">
                Points de vaccination
              </DropdownItem>
              <DropdownItem key="grippe" startContent={<Activity size={16} />} href="/grippe">
                Surveillance Grippe
              </DropdownItem>
              <DropdownItem key="settings" startContent={<User size={16} />} href="/profile">
                Mon profil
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
